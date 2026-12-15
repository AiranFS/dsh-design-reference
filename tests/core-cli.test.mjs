import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, mkdir, rm, writeFile, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

test('offline CLI binds to the supplied tree, verifies root license and preserves last output',async t=>{
  const dir=await mkdtemp(join(tmpdir(),'index-cli-'));
  t.after(()=>rm(dir,{recursive:true,force:true,maxRetries:5,retryDelay:75}));
  const output=join(dir,'out','index.json'), tree=join(dir,'tree.json');
  const root='MIT License\n', source='# Example\n## Layout\nText\n';
  const entries=[];
  await mkdir(join(dir,'design-md','example'),{recursive:true});
  for (const [path,text] of [['LICENSE',root],['design-md/example/DESIGN.md',source]]) {
    await writeFile(join(dir,path),text);
    const size=Buffer.byteLength(text);
    entries.push({path,size,sha:createHash('sha1').update('blob '+size+'\0'+text).digest('hex')});
  }
  const sha='d'.repeat(40);
  await writeFile(tree,JSON.stringify({entries,truncated:false,sha}));
  const run=(...extra)=>spawnSync(process.execPath,['scripts/update-index.mjs','--tree',tree,'--source',dir,'--output',output,...extra],{stdio:'inherit'}).status;
  assert.equal(run(),0);
  const original=await readFile(output,'utf8');
  assert.equal(JSON.parse(original).commit,sha);
  assert.equal(run('check','--commit',sha,'--data-dir',join(dir,'data')),0);
  assert.equal(run('--commit','e'.repeat(40)),1);
  await writeFile(join(dir,'LICENSE'),'tampered');
  assert.equal(run(),1);
  assert.equal(await readFile(output,'utf8'),original);
});
