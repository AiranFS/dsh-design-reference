import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { buildIndex, REPOSITORY } from '../src/core/builder.js';
import { writeJson } from '../src/core/disk.js';

async function main() {
  const options=Object.fromEntries(['source','tree','output','commit','repository','data-dir','index-id'].map(key=>[key,{type:'string'}]));
  const {values,positionals}=parseArgs({options,allowPositionals:true});
  const action=positionals[0] || 'build';
  const {source,tree,output='data/index.json',repository=REPOSITORY}=values;
  if (positionals.length>1) throw Error('仅接受一个动作');
  if (action==='build') {
    if(!source || !tree) throw Error('离线构建需要 --source <仓库根目录> --tree <目录快照>');
    const snapshot=JSON.parse(await readFile(tree,'utf8'));
    const commit=values.commit || snapshot.sha;
    if(snapshot.sha!==commit) throw Error('commit 与目录快照 SHA 必须一致');
    const load=({path})=>readFile(join(source,path),'utf8');
    const index=await buildIndex({tree:snapshot,repository,commit,loadDocument:load,loadLicense:load});
    await writeJson(output,index);
    const {entries,indexId}=index;
    return {output,indexId,commit,total:entries.length,readmes:entries.filter(row=>row.readmePath).length,
      bytes:entries.reduce((sum,row)=>sum+row.size,0),reviewRequired:entries.filter(row=>row.license.reviewRequired).length,
      warnings:entries.filter(row=>row.warnings.length).map(({slug,warnings})=>({slug,warnings}))};
  }
  if(!['check','apply','rollback'].includes(action)) throw Error('动作应为 build、check、apply 或 rollback');
  const { DesignReferenceStore }=await import('../src/core/index.js');
  const store=new DesignReferenceStore({dataDir:values['data-dir']||'.runtime/store',packageIndexPath:output,repository});
  await store.init();
  return store.update({action,commit:values.commit,indexId:values['index-id']});
}
main().then(value=>console.log(JSON.stringify(value,null,2))).catch(error=>{
  console.error(error.message);
  process.exitCode=1;
});
