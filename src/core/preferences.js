import { rm } from 'node:fs/promises';
import { join, resolve, isAbsolute } from 'node:path';
import { readOptional, writeJson } from './disk.js';
import { digest, timestamp } from './builder.js';
import { exactEntry } from './search.js';

export async function projectPreference(index,dataDir,{workspace,action,slug},now) {
  if (typeof workspace!=='string' || !workspace.trim() || workspace.includes('\0')) throw Error('需要明确项目目录');
  if (!isAbsolute(workspace.trim())) throw Error('请输入项目绝对路径');
  workspace=resolve(workspace.trim());
  const key=digest(process.platform==='win32' ? workspace.toLowerCase() : workspace);
  const path=join(dataDir,'preferences',key+'.json');
  switch(action) {
    case 'get': return JSON.parse(await readOptional(path) ?? 'null');
    case 'clear': await rm(path,{force:true}); return null;
    case 'set': {
      const entry=exactEntry(index,slug);
      const value={workspace,slug,name:entry.name,indexId:index.indexId,updatedAt:timestamp(now)};
      await writeJson(path,value);
      return value;
    }
    default: throw Error('未知偏好操作');
  }
}
