import { readFile } from 'node:fs/promises';
import { REPOSITORY, assertRepo, validateIndex } from './builder.js';
import { gitSource, SourceCache } from './source.js';
import { projectPreference } from './preferences.js';
import { searchIndex } from './search.js';
import { loadActive, updateIndex } from './update.js';
export { diffIndexes } from './update.js';

export { buildIndex, validateIndex, PINNED_COMMIT, REPOSITORY } from './builder.js';
export { parseDesign } from './parser.js';
export { searchIndex, exactEntry } from './search.js';
export { projectPreference } from './preferences.js';
export { SourceCache } from './source.js';

export class DesignReferenceStore {
  #index;
  #versions=[];
  #updating=false;
  constructor({dataDir,packageIndexPath,repository=REPOSITORY,commit,fetchImpl=globalThis.fetch,now}) {
    this.repository=assertRepo(repository);
    this.dataDir=dataDir;
    this.packageIndexPath=packageIndexPath;
    this.commit=commit;
    this.now=now;
    this.source=gitSource(repository,fetchImpl);
    this.cache=new SourceCache(dataDir,this.source);
  }
  async init() {
    const pkg=validateIndex(JSON.parse(await readFile(this.packageIndexPath,'utf8')),this.repository);
    if(this.commit && pkg.commit!==this.commit) throw Error('随包索引提交与指定版本有差异');
    const state=await loadActive(this.dataDir,pkg);
    this.#index=state.index;
    this.#versions=state.versions;
    return this;
  }
  async update(args) {
    if(this.#updating) throw Error('已有更新正在执行');
    this.#updating=true;
    try {
      const state=await updateIndex(this,this.#index,this.#versions,args);
      this.#index=state.index;
      this.#versions=state.versions;
      return structuredClone(state.result);
    } finally { this.#updating=false; }
  }
  async status(workspace) {
    const index=this.#index;
    const preference=workspace ? await this.preference({workspace,action:'get'}) : null;
    const warnings=index.entries.flatMap(row=>row.warnings.map(message=>row.slug+' '+message));
    return structuredClone({...index,total:index.entries.length,preference,warnings,versions:this.#versions});
  }
  // Return one consistent snapshot for the panel without cloning the entire index twice.
  async gallery({workspace,query,limit}) {
    const preference=workspace ? await this.preference({workspace,action:'get'}) : null;
    const index=this.#index;
    const {items}=searchIndex(index,{query,limit,workspace,browse:!query,preference});
    return {
      status:{indexId:index.indexId,commit:index.commit,total:index.entries.length,preference,versions:this.#versions},
      items:await Promise.all(items.map(async row=>{
        const {slug,name,tags,reasons,sourceUrl,summary,license,sections}=row;
        return {
          slug,name,tags,reasons,sourceUrl,summary,license,
          cached:await this.cache.hasCached(index,row),
          sections:sections.map(({id,title})=>({id,title}))
        };
      }))
    };
  }
  async search({workspace,...args}={}) {
    const preference=workspace ? await this.preference({workspace,action:'get'}) : null;
    return structuredClone(searchIndex(this.#index,{...args,preference}));
  }
  catalog({limit=200,workspace}={}) {
    return this.search({query:'',browse:true,limit,workspace});
  }
  async read(args,signal) {
    return structuredClone(await this.cache.read(this.#index,args,signal));
  }
  async preference(args) {
    return projectPreference(this.#index,this.dataDir,args,this.now);
  }
}
