import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile, rename, rm } from 'node:fs/promises';
import { dirname } from 'node:path';

export async function atomicWrite(path, data) {
  await mkdir(dirname(path),{recursive:true});
  const temp=path+'.'+randomUUID()+'.tmp';
  try {
    await writeFile(temp,data,{flag:'wx',mode:0o600,flush:true});
    await rename(temp,path);
  } finally {
    await rm(temp,{force:true});
  }
}
export async function readOptional(path) {
  try { return await readFile(path,'utf8'); }
  catch (error) { if(error.code==='ENOENT') return null; throw error; }
}
export const writeJson = (path,value) => atomicWrite(path,JSON.stringify(value)+'\n');
