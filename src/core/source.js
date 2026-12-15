import { join } from 'node:path';
import { assertSha, verifyBlob } from './builder.js';
import { readOptional, atomicWrite } from './disk.js';
import { exactEntry } from './search.js';

export function gitSource(repository,fetchImpl) {
  const api='https://api.github.com/repos/'+repository;
  async function request(url,caller) {
    const timeout=AbortSignal.timeout(30000);
    const signal=caller ? AbortSignal.any([caller,timeout]) : timeout;
    const response=await fetchImpl(url,{signal,redirect:'error'});
    if (!response.ok) throw Error('上游响应 HTTP '+response.status);
    return response;
  }
  return {
    async main() { return assertSha((await (await request(api+'/commits/main')).json()).sha); },
    async tree(commit) { return (await request(api+'/git/trees/'+assertSha(commit)+'?recursive=1')).json(); },
    async raw(commit,row,signal) {
      const url='https://raw.githubusercontent.com/'+repository+'/'+assertSha(commit)+'/'+row.path;
      const response=await request(url,signal);
      const text=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(await response.arrayBuffer());
      // Accept a restored newline convention only with an exact Git object match.
      for (const candidate of response.originalCandidates || []) {
        if (candidate === text || Buffer.byteLength(candidate) !== row.size) continue;
        try { return verifyBlob(candidate,row); } catch { /* check original below */ }
      }
      return verifyBlob(text,row);
    },
  };
}

export class SourceCache {
  #memory=new Map();
  constructor(dataDir,source) {
    this.root=join(dataDir,'cache');
    this.source=source;
  }
  async hasCached(index, row) {
    const { commit } = index;
    const { blobSha, license } = row;
    const key = join(this.root, commit, blobSha + '.md');
    const persistent = license.cacheAllowed === true && !license.reviewRequired;
    const text = persistent ? await readOptional(key) : this.#memory.get(key);
    if (text == null) return false;
    try { verifyBlob(text, row); return true; } catch { return false; }
  }
  async read(index,{slug,fetch=false,sectionId=null,offset=0,limit=4000},signal) {
    signal?.throwIfAborted();
    const row=exactEntry(index,slug);
    const {commit,indexId}=index;
    const {sections,blobSha,sourceUrl,license}=row;
    const section=sections.find(s=>s.id===sectionId);
    if(sectionId!==null && !section) throw Error('章节不存在');
    if(!Number.isSafeInteger(offset) || offset<0 || !Number.isSafeInteger(limit) || limit<1) throw Error('无效的分页参数');
    limit=Math.min(limit,8000);
    const key=join(this.root,commit,blobSha+'.md');
    const persistent=license.cacheAllowed===true && !license.reviewRequired;
    let text=persistent ? await readOptional(key) : this.#memory.get(key);
    signal?.throwIfAborted();
    let cacheStatus=persistent ? 'hit' : 'memory';
    if(text!=null) {
      try { verifyBlob(text,row); } catch { text=null; }
    }
    if(text==null && fetch===true) {
      text=await this.source.raw(commit,row,signal);
      signal?.throwIfAborted();
      if(persistent) {
        await atomicWrite(key,text);
        cacheStatus='fetched';
      } else this.#memory.set(key,text);
    }
    const base={slug,indexId,commit,blobSha,sourceUrl,license,sections,sectionId,offset,limit};
    if(text==null) return {...base,available:false,cacheStatus:'miss',text:'',total:0,nextOffset:null};
    const chars=Array.from(section ? text.slice(section.start,section.end) : text);
    const page=chars.slice(offset,offset+limit).join('');
    const nextOffset=offset+limit<chars.length ? offset+limit : null;
    return {...base,available:true,cacheStatus,text:page,total:chars.length,nextOffset};
  }
}
