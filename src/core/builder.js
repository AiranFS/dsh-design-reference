import { createHash } from 'node:crypto';
import { parseDesign } from './parser.js';

export const REPOSITORY='VoltAgent/awesome-design-md';
export const PINNED_COMMIT='f263c872e7ca1d41581cfee762df0017ce9018cc';
export const digest = value => createHash('sha256').update(value).digest('hex');
export const timestamp = now => new Date(now ? now() : Date.now()).toISOString();
export function assertSha(value) {
  if(typeof value!=='string' || !/^[a-f0-9]{40}$/.test(value)) throw Error('无效的 Git SHA');
  return value;
}
export function assertSlug(value) {
  if(typeof value!=='string' || value.length>128 || !/^[a-zA-Z0-9_-]+(?:\.[a-zA-Z0-9_-]+)*$/.test(value)) throw Error('无效 slug');
  return value;
}
export function assertRepo(value) {
  if(typeof value!=='string' || !/^[\w-]+\/[\w-]+(?:\.[\w-]+)*$/.test(value)) throw Error('无效的仓库名称');
  return value;
}
export const blobUrl=(repo,commit,path)=>'https://github.com/'+repo+'/blob/'+commit+'/'+path;
export function verifyBlob(text,row) {
  if(typeof text!=='string' || Buffer.byteLength(text)!==row.size ||
    createHash('sha1').update('blob ' + row.size + '\0').update(text).digest('hex')!==row.blobSha) {
    throw Error('Git blob 校验失败 ' + row.path);
  }
  return text;
}
function record(item) {
  if(!item || (item.type && item.type!=='blob') || (item.mode && !['100644','100755'].includes(item.mode)) ||
     !Number.isSafeInteger(item.size) || item.size<1 || item.size>2_000_000) throw Error('无效的 Git 文件 ' + item?.path);
  return {path:item.path,blobSha:assertSha(item.sha),size:item.size};
}
function identity({schemaVersion,repository,commit,license,entries}) {
  return 'sha256:'+digest(JSON.stringify({schemaVersion,repository,commit,license,entries}));
}
export function validateIndex(index,repository=REPOSITORY) {
  if(index.schemaVersion!==1 || index.repository!==assertRepo(repository) || !Array.isArray(index.entries) || !index.entries.length) throw Error('索引格式错误');
  assertSha(index.commit);
  if(index.indexId!==identity(index)) throw Error('索引指纹错误');
  const seen = new Set();
  for(const row of index.entries) {
    const path='design-md/'+assertSlug(row.slug)+'/DESIGN.md';
    if (seen.has(row.slug) || path!==row.path || row.sourceUrl!==blobUrl(repository,index.commit,path) || !Array.isArray(row.sections) || !row.license || !row.summary) throw Error('索引条目错误 '+row.slug);
    seen.add(row.slug);
    assertSha(row.blobSha);
  }
  return index;
}

export async function buildIndex({tree,repository=REPOSITORY,commit,loadDocument,loadLicense,previous,now}) {
  assertRepo(repository);
  assertSha(commit);
  const items=tree?.entries instanceof Array ? tree.entries : tree?.tree;
  if(!Array.isArray(items) || tree.truncated!==false) throw Error('缺失或截断的仓库树');
  const files=new Map(items.map(item=>[item.path,item]));
  if(files.size!==items.length) throw Error('仓库树含重复路径');
  const root=record(files.get('LICENSE'));
  let name='MIT';
  if (previous?.license.blobSha===root.blobSha) name=previous.license.name;
  else if(loadLicense) {
    const text=verifyBlob(await loadLicense(root),root);
    if (!/^MIT License\s*$/im.test(text)) name='unknown';
  } else name='unknown';
  const license={...root,name,sourceUrl:blobUrl(repository,commit,root.path)};
  const old=new Map(previous?.entries.map(row=>[row.slug,row]));
  const designs=items.filter(item=>item.path.startsWith('design-md/') && item.path.endsWith('/DESIGN.md'));
  designs.sort((a,b)=>a.path<b.path?-1:1);
  const entries=[];
  for(const item of designs) {
    const slug=assertSlug(item.path.split('/')[1]);
    if(item.path!=='design-md/'+slug+'/DESIGN.md') throw Error('无效源路径');
    const row={slug,...record(item)};
    const readme=files.get('design-md/'+slug+'/README.md');
    const prev=old.get(slug);
    const source={...row,readmePath:readme?.path??null,readmeBlobSha:readme?.sha??null,sourceUrl:blobUrl(repository,commit,row.path)};
    if(prev && prev.blobSha===row.blobSha && prev.size===row.size && previous.license.name===name) {
      entries.push({...prev,...source});
      continue;
    }
    try {
      const text=verifyBlob(await loadDocument(row),row);
      entries.push({...source,...parseDesign(text,{slug,repositoryLicense:name})});
    } catch(error) { throw Error(slug+' '+error.message,{cause:error}); }
  }
  const index={schemaVersion:1,repository,commit,generatedAt:timestamp(now),license,entries};
  return validateIndex({...index,indexId:identity(index)},repository);
}
