import { join } from 'node:path';
import { readFile } from 'node:fs/promises';
import { assertSha, buildIndex, validateIndex } from './builder.js';
import { readOptional, writeJson } from './disk.js';

function version({indexId,commit,generatedAt,entries}) {
  return {indexId,commit,generatedAt,total:entries.length};
}
function versionPath(dir,id) {
  if(typeof id!=='string' || !/^sha256:[a-f0-9]{64}$/.test(id)) throw Error('无效的索引编号');
  return join(dir,'versions',id.slice(7)+'.json');
}
async function readVersion(dir,id,repo) {
  const text=await readFile(versionPath(dir,id),'utf8');
  const index=validateIndex(JSON.parse(text),repo);
  if(index.indexId!==id) throw Error('索引版本校验失败');
  return index;
}
export async function loadActive(dir,pkg) {
  const text=await readOptional(join(dir,'current.json'));
  if(text===null) return {index:pkg,versions:[version(pkg)]};
  const {indexId,versions}=JSON.parse(text);
  if(!Array.isArray(versions) || !versions.some(row=>row.indexId===indexId)) throw Error('当前版本记录无效');
  return {index:await readVersion(dir,indexId,pkg.repository),versions};
}

export function diffIndexes(active,candidate) {
  const before=new Map(active.entries.map(row=>[row.slug,row]));
  const after=new Map(candidate.entries.map(row=>[row.slug,row]));
  const added=[],removed=[],modified=[],licenseChanged=[],warnings=[];
  for(const [slug,row] of after) {
    const old=before.get(slug);
    if(!old) added.push(slug);
    else {
      if(old.blobSha!==row.blobSha || old.readmeBlobSha!==row.readmeBlobSha) modified.push(slug);
      if(JSON.stringify(old.license)!==JSON.stringify(row.license)) licenseChanged.push(slug);
    }
    if(!old || old.blobSha!==row.blobSha) warnings.push(...row.warnings.map(w=>slug+' '+w));
  }
  for(const slug of before.keys()) if(!after.has(slug)) removed.push(slug);
  if(active.license.blobSha!==candidate.license.blobSha) warnings.push('根许可文件发生变化，请复核来源。');
  return {changed:active.indexId!==candidate.indexId,added,removed,modified,licenseChanged,warnings};
}

export async function updateIndex({dataDir,source,now},active,versions,{action,commit,indexId}) {
  let candidate;
  if(action==='rollback') {
    if(!versions.some(row=>row.indexId===indexId)) throw Error('请选择已保留的索引版本');
    candidate=await readVersion(dataDir,indexId,active.repository);
  } else if(action==='check' || action==='apply') {
    if(action==='apply' && commit===undefined) throw Error('请先检查版本');
    commit=commit===undefined ? await source.main() : assertSha(commit);
    if(commit===active.commit) candidate=active;
    else {
      const tree=await source.tree(commit);
      const load=row=>source.raw(commit,row);
      candidate=await buildIndex({tree,repository:active.repository,commit,loadDocument:load,loadLicense:load,previous:active,now});
    }
  } else throw Error('未知更新操作');

  const diff=diffIndexes(active,candidate);
  let index=active;
  if(action!=='check' && diff.changed) {
    versions=[version(candidate), ...versions.filter(row=>row.indexId!==candidate.indexId)];
    // Immutable snapshots precede the single authoritative pointer. Orphans are never listed.
    await writeJson(versionPath(dataDir,active.indexId),active);
    if(action==='apply') await writeJson(versionPath(dataDir,candidate.indexId),candidate);
    await readVersion(dataDir,candidate.indexId,active.repository);
    await writeJson(join(dataDir,'current.json'),{indexId:candidate.indexId,versions});
    index=candidate;
  }
  return {index,versions,result:{action,...version(candidate),...diff,versions}};
}
