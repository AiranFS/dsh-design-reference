import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, rm, readFile, writeFile, readdir, mkdir } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import {buildIndex,DesignReferenceStore,parseDesign,searchIndex} from '../src/core/index.js';
const repository = 'VoltAgent/awesome-design-md';
const commit = 'a'.repeat(40), next = 'b'.repeat(40);
const sha = text => createHash('sha1').update('blob ' + Buffer.byteLength(text) + '\0').update(text).digest('hex');
const docs = {};
for (const slug of ['linear.app', 'kraken', 'github', 'figma', 'x.ai', 'opencode.ai', 'mistral.ai', 'together.ai']) {
  const file = slug.endsWith('.ai') ? 'xai' : slug.split('.')[0];
  docs[slug] = (await readFile(new URL('fixtures/' + file + '.md', import.meta.url), 'utf8')).replace('x.ai', slug);
}
const license = 'MIT License\n\nCopyright (c) Test\n';
function treeOf(sources) {
  const entry = (path, text) => ({ path, type:'blob', size:Buffer.byteLength(text), sha:sha(text) });
  return { truncated:false, entries:[entry('LICENSE', license), entry('design-md/linear.app/README.md', 'readme'),
    ...Object.entries(sources).map(([slug,text]) => entry('design-md/' + slug + '/DESIGN.md',text))] };
}
async function build(sources=docs) {
  assert.equal(typeof buildIndex, 'function', 'buildIndex must be exported');
  return buildIndex({repository, commit, tree:treeOf(sources), loadLicense:async()=>license, loadDocument:async row=>sources[row.slug]});
}
function network(sources, calls) {
  return async url => {
    calls.push(url);
    if (url.endsWith('/commits/main')) return Response.json({sha:next});
    if (url.includes('/git/trees/' + next)) return Response.json({tree:treeOf(sources).entries,truncated:false});
    if (url.endsWith('/LICENSE')) return new Response(license);
    const slug = url.split('/').at(-2);
    if (!sources[slug]) throw Error('unexpected URL ' + url);
    return new Response(sources[slug]);
  };
}
async function setup(t, sources=docs) {
  const dir = await mkdtemp(join(tmpdir(),'design-core-'));
  t.after(()=>rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:75}));
  const packageIndexPath = join(dir,'index.json'), dataDir = join(dir,'data'), calls = [];
  const index = await build();
  await writeFile(packageIndexPath,JSON.stringify(index));
  const open = async (fetchImpl=network(sources,calls)) => {
    const store = new DesignReferenceStore({dataDir,packageIndexPath,repository,commit,fetchImpl});
    await store.init();
    return store;
  };
  return {store:await open(),open,calls,dataDir,index,dir};
}

test('extracts evidence, document licensing and sections without storing raw text',async()=>{
  const index = await build();
  assert.equal(index.entries.length,8);
  assert.equal(index.commit,commit);
  assert.equal(index.indexId,(await build()).indexId);
  const find = slug => index.entries.find(row=>row.slug===slug);
  const linear = find('linear.app');
  assert.equal(linear.name,'Linear');
  assert.equal(linear.blobSha,sha(docs['linear.app']));
  assert.ok(linear.sourceUrl.includes(commit + '/' + linear.path));
  assert.equal(linear.readmePath,'design-md/linear.app/README.md');
  assert.ok(linear.summary.colors.includes('#5E6AD2'));
  assert.ok(linear.summary.typography.includes('Inter'));
  assert.equal(find('kraken').readmePath,null);
  assert.equal(find('kraken').name,'Kraken');
  assert.ok(find('kraken').warnings.length);
  assert.equal(find('figma').name,'Figma');
  assert.equal(find('github').license.reviewRequired,true);
  assert.equal(find('github').license.analyzedBy,'DESIGN.md Pro');
  assert.equal(find('github').license.cacheAllowed,false);
  assert.equal(find('github').license.repository,'MIT');
  assert.equal(JSON.stringify(index).includes('Calm, precise interfaces'),false);
});

test('rejects unsafe slugs, corrupt blobs, truncated trees and broken YAML',async()=>{
  for (const slug of ['..','x..ai','.x','bad.','a%2Fb','foo\\bar','x/y']) {
    await assert.rejects(build({[slug]:'# test'}));
  }
  await assert.rejects(buildIndex({tree:{...treeOf(docs),truncated:true},commit,loadDocument:async()=>''}));
  await assert.rejects(buildIndex({tree:treeOf(docs),commit,loadDocument:async()=>'tampered'}));
  await assert.rejects(build({foo:'---\nname: [x\n---\n# broken'}));
});

test('recovers unquoted description with warning, captures license comments and ignores fenced headings',async()=>{
  const text='---\nversion: alpha\nname: Foo-design-analysis\ndescription: Plain body: text\nlicense: Custom\n# Keep lines when copying or sharing this file.\ntypography:\n  title: {fontFamily: Hand, fontSize: 24px}\nrounded: {md: 8px}\nspacing: {sm: 4px}\n---\n## Layout\n~~~\n## Ignore\n~~~\n## Layout\n';
  const [row]=(await build({foo:text})).entries;
  assert.equal(row.name,'Foo');
  assert.equal(row.sections.length,2);
  assert.notEqual(row.sections[0].id,row.sections[1].id);
  assert.ok(row.warnings.some(w=>w.includes('description')));
  assert.ok(row.license.copying.includes('Keep'));
  assert.ok(row.summary.typography.includes('Hand'));
  assert.ok(row.summary.spacing.includes('4px'));
  assert.ok(row.summary.radius.includes('8px'));
});

test('Raycast metadata and Kraken font table recover explicit evidence',async()=>{
  const row=parseDesign('---\n属于: A design: dark\ndescription: |\n  normal\n---\n## Typography\n### Font Families\n| Role | Font | Size |\n| Hero | Kraken-Brand | 48px |',{slug:'raycast'});
  assert.ok(row.warnings.some(w=>w.includes('属于')));
  assert.ok(row.summary.typography.includes('Kraken-Brand'));
  assert.equal(row.summary.typography.includes('Families'),false);
});

test('spacing and typography prefer YAML, and Markdown fallback excludes breakpoints, radii and letter spacing',()=>{
  const body='## Typography\n| Title | Face | 32px | -1px |\n## Layout\n### Spacing\nScale: 4px, 8px\n### Container\n768px, 1920px\n### Radius\n9999px';
  const meta='---\nspacing: {sm: 16px}\ntypography: {body: {fontFamily: Inter, fontSize: 16px, fontWeight: 400}}\n---\n';
  const front=parseDesign(meta+body,{slug:'brand'});
  assert.deepEqual(front.summary.spacing,['16px']);
  assert.deepEqual(front.summary.typography,['Inter','16px / 400']);
  const fallback=parseDesign(body,{slug:'brand'});
  assert.deepEqual(fallback.summary.spacing,['4px','8px']);
  assert.deepEqual(fallback.summary.typography,['Face','32px']);
});

test('card themes follow canvas evidence instead of incidental mentions of dark text',()=>{
  const row=parseDesign('---\ncolors:\n  canvas: "#ffffff"\n---\n## Overview\nDark text', {slug:'sample'});
  assert.ok(row.tags.includes('浅色'));
  assert.equal(row.tags.includes('暗色'),false);
});

test('comparison text is not industry evidence and Chinese unspaced style queries are searchable',async()=>{
  const index=await build({
    shops:'---\nname: Shop\ndescription: A warm marketplace rather than the heavy weight that fintech systems use.\n---\n## Overview\nCommerce',
    bank:'---\nname: Bank\ndescription: A minimalist dark financial platform\n---\n## Overview\nMonochrome buttons',
  });
  assert.equal(index.entries.find(row=>row.slug==='shops').tags.includes('金融'),false);
  assert.ok(index.entries.find(row=>row.slug==='bank').tags.includes('金融'));
  assert.equal(searchIndex(index,{query:'暗色极简金融仪表盘'}).items[0].slug,'bank');
});

test('Chinese compound style phrases recognize synonyms and rank crypto evidence above generic colors',async()=>{
  const index=await build({
    control:'# Control\nDark technical dashboard',
    coin:'# Coin\nPurple crypto exchange',
    market:'---\nname: Market\ndescription: E-commerce marketplace\n---\n## Theme\nPurple cards, not the heavy weights that financial systems use.',
  });
  const style=searchIndex(index,{query:'深色科技感仪表盘'}).items[0];
  assert.equal(style.slug,'control');
  assert.equal(style.reasons.length,3);
  const brand=searchIndex(index,{query:'紫色加密货币'}).items[0];
  assert.equal(brand.slug,'coin');
  assert.equal(brand.reasons.length,2);
  assert.equal(index.entries.find(e=>e.slug==='market').tags.includes('金融'),false);
});

test('search is offline, ranks aliases, returns reasons and separates browse from empty input',async t=>{
  const {store,calls}=await setup(t);
  for (const query of ['Linear','LINEAR.APP','极简','紫色']) {
    const result=await store.search({query});
    assert.equal(result.items[0].slug,'linear.app');
    assert.ok(result.items[0].reasons.length);
  }
  for (const query of [' ','','missing-word-zxyz']) assert.deepEqual((await store.search({query})).items,[]);
  assert.equal((await store.catalog()).items.length,8);
  assert.equal((await store.search({query:'',browse:true,limit:200})).total,8);
  assert.equal((await store.search({query:'.ai'})).items.length,3);
  for (const slug of ['linear.app','x.ai','opencode.ai','mistral.ai','together.ai']) {
    assert.equal((await store.read({slug})).slug,slug);
  }
  for (const slug of ['linear','LINEAR.APP','../linear.app','linear.app/','constructor']) await assert.rejects(store.read({slug,fetch:true}));
  assert.deepEqual(calls,[]);
});

test('reads exact sections, pages Unicode text, persists verified blob and distinguishes offline miss',async t=>{
  const {store,open,calls,dataDir}=await setup(t);
  const slug='linear.app';
  const miss=await store.read({slug});
  assert.equal(miss.cacheStatus,'miss');
  assert.equal(miss.available,false);
  assert.equal(miss.text,'');
  assert.equal(calls.length,0);
  const sectionId=miss.sections.find(s=>s.title.includes('Colors')).id;
  const first=await store.read({slug,fetch:true,sectionId,limit:10});
  assert.equal(first.cacheStatus,'fetched');
  assert.equal(first.nextOffset,10);
  const second=await (await open()).read({slug,sectionId,offset:10});
  assert.equal(second.cacheStatus,'hit');
  assert.equal(second.nextOffset,null);
  const joined=first.text+second.text;
  assert.match(joined,/#5E6AD2/);
  assert.doesNotMatch(joined,/Typography/);
  assert.equal(calls.length,1);
  await assert.rejects(store.read({slug,sectionId:'missing'}));
  await assert.rejects(store.read({slug,offset:-1}));
  const cached=(await readdir(dataDir,{recursive:true})).find(path=>path.includes(sha(docs[slug])) && path.includes(commit));
  assert.ok(cached);
  await writeFile(join(dataDir,cached),'wrong');
  assert.equal((await (await open()).read({slug})).available,false);
});

test('an unknown root is review-only, and pagination keeps Unicode code points intact',async t=>{
  const unknown=await buildIndex({tree:treeOf(docs),commit,loadDocument:async row=>docs[row.slug]});
  assert.equal(unknown.entries.every(e=>e.license.reviewRequired && !e.license.cacheAllowed),true);
  const sources={...docs,figma:'# Figma\n## 色板\n😀紫色🎨\n'};
  const {store}=await setup(t,sources);
  await store.update({action:'apply',commit:next});
  const slug='figma',sectionId='色板';
  let offset=0,joined='';
  do {
    const page=await store.read({slug,fetch:true,sectionId,offset,limit:1});
    assert.ok(page.text.isWellFormed());
    joined+=page.text;
    offset=page.nextOffset;
  } while(offset!==null);
  assert.equal(joined,'## 色板\n😀紫色🎨\n');
});

test('review-required license only permits memory caching and integrity failures leave no blob',async t=>{
  const {store,open}=await setup(t);
  const slug='github';
  assert.equal((await store.read({slug,fetch:true})).cacheStatus,'memory');
  assert.equal((await store.read({slug})).available,true);
  const g1 = await store.gallery({ limit: 10 });
  assert.equal(g1.items.find(x => x.slug === 'linear.app')?.cached, false);
  assert.equal(g1.items.find(x => x.slug === slug)?.cached, true);
  assert.equal((await (await open()).read({slug})).cacheStatus,'miss');
  await assert.rejects((await open(async()=>new Response('bad'))).read({slug:'figma',fetch:true}));
  assert.equal((await store.read({slug:'figma'})).available,false);
});

test('preference only writes on explicit changes, scopes by workspace and never creates a project file',async t=>{
  const {store,open,dataDir,dir}=await setup(t);
  await assert.rejects(store.preference({workspace:'relative-project',action:'set',slug:'linear.app'}),/绝对路径/);
  const workspace=join(dir,'project');
  await mkdir(workspace);
  const contents=()=>readdir(dataDir,{recursive:true}).catch(e=>e.code==='ENOENT'?[]:Promise.reject(e));
  const before=await contents();
  assert.equal(await store.preference({workspace,action:'get'}),null);
  await store.search({workspace,query:'Linear'});
  await store.status(workspace);
  await assert.rejects(store.preference({workspace,action:'set',slug:'linear'}));
  assert.deepEqual(await contents(),before);
  await store.preference({workspace,action:'set',slug:'linear.app'});
  const other=await open();
  assert.equal((await other.preference({workspace,action:'get'})).slug,'linear.app');
  assert.equal(await other.preference({workspace:dir,action:'get'}),null);
  assert.equal((await other.search({workspace,query:'Kraken'})).items[0].slug,'kraken');
  await other.preference({workspace,action:'clear'});
  assert.equal(await store.preference({workspace,action:'get'}),null);
  assert.deepEqual(await readdir(workspace),[]);
});

test('manual check resolves main, reuses blobs, apply saves versions and rollback survives restart',async t=>{
  const sources={...docs, kraken:docs.kraken+'\nExtra\n',newbrand:'# NewBrand\n## Section\nBody',figma:docs.figma.replace('alpha: true','license: custom')};
  delete sources['x.ai'];
  const {store,index,calls,open}=await setup(t,sources);
  const check=await store.update({action:'check'});
  assert.equal(check.commit,next);
  assert.deepEqual(check.added,['newbrand']);
  assert.deepEqual(check.removed,['x.ai']);
  assert.deepEqual(check.modified,['figma','kraken']);
  assert.deepEqual(check.licenseChanged,['figma']);
  assert.equal((await store.status()).indexId,index.indexId);
  const applied=await store.update({action:'apply',commit:check.commit});
  assert.notEqual(applied.indexId,index.indexId);
  assert.equal(applied.indexId,check.indexId);
  assert.equal(calls.some(url=>url.includes('/linear.app/')),false);
  const fresh=await open();
  assert.equal((await fresh.status()).commit,next);
  assert.ok((await fresh.status()).entries.every(e=>e.sourceUrl.includes(next)));
  await assert.rejects(fresh.update({action:'rollback',indexId:'../bad'}));
  const offline=await open(async()=>{throw Error('network unavailable')});
  await assert.rejects(offline.update({action:'apply',commit:'c'.repeat(40)}));
  assert.equal((await (await open()).status()).indexId,check.indexId);
  await fresh.update({action:'rollback',indexId:index.indexId});
  assert.equal((await (await open()).status()).indexId,index.indexId);
});

test('failed network, parsing and disk writes preserve the active version',async t=>{
  const {open,index,dataDir}=await setup(t);
  for (const fetchImpl of [async()=>{throw Error('offline')},network({broken:'---\nname: [\n---\n# bad'},[])]) {
    const store=await open(fetchImpl);
    await assert.rejects(store.update({action:'apply',commit:next}));
    assert.equal((await store.status()).indexId,index.indexId);
  }
  const store=await open();
  await mkdir(join(dataDir,'current.json'),{recursive:true});
  await assert.rejects(store.update({action:'apply',commit:next}));
  assert.equal((await store.status()).indexId,index.indexId);
});

test('apply requires an explicit commit and offline read honors AbortSignal',async t=>{
  const calls=[];
  const {open}=await setup(t);
  const store=await open(async url=>{calls.push(url);return new Response(JSON.stringify({sha:next}));});
  await assert.rejects(store.update({action:'apply'}),/版本/);
  assert.equal(calls.length,0);
  const controller=new AbortController();
  controller.abort(new DOMException('aborted','AbortError'));
  await assert.rejects(store.read({slug:'linear.app',fetch:false},controller.signal),{name:'AbortError'});
});
