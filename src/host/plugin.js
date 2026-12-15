import { designCommand } from './command.js'
import {hostLanguage, labels} from './locale.js'
import {translateMessage, translateTag} from '../i18n.js'
import { readFile } from 'node:fs/promises'
import { join, dirname } from 'node:path'
import { createHttpRoute, validate } from './http.js'

function object(properties, required = [], additionalProperties = false) {
  return {type:'object',properties,required,additionalProperties}
}
const str = {type:'string'}
const open = object({},[],true)
const output = schema => ({schema,render:(_args,value)=>[{type:'text',text:JSON.stringify(value)}]})
const workspaceOf = (ctx,exec) => {
  const path = exec?.agent?.session?.header?.cwd || ctx.get?.('workingDirectory')
  return typeof path === 'string' && path.trim() || undefined
}
export async function registerPlugin(ctx,{store,packageRoot,language}) {
  const lang = hostLanguage(language)
  // Older hosts may lack command discovery. Keep the gallery usable there.
  if (ctx.inject) ctx.inject(['commands'], commandCtx => {
    commandCtx.commands.register(designCommand(store, lang))
  })
  const [search,range,read,offset,page,preference,integer,choose] = labels[lang]
  const file = join(packageRoot,'skills','design-reference',lang === 'en' ? 'SKILL.md' : lang+'.md')
  const doc = await readFile(file,'utf8')
  const content = doc.replace(/^---\r?\n[\s\S]+?\r?\n---\r?\n/,'')
  const skill = { name:'design-reference',source:'runtime',content,
    description:doc.match(/^description: (.+)$/m)[1].trim(),
    invocation:{modelInvocable:true,userInvocable:true} }
  if (ctx.skills.register) ctx.skills.register(skill)
  else {
    const {content:body,...meta} = skill
    const candidate = {...meta,source:'bundled',provider:'dsh-design-reference',rank:600,locator:file,path:file,metadata:{},resourceBase:{kind:'directory',path:dirname(file)}}
    ctx.skills.registerProvider(()=>({name:candidate.provider,list:()=>[candidate],get:async key=>(key?.name ?? key)===skill.name || key===file ? {...candidate,content:body}:undefined}))
  }
  ctx.effect(()=>ctx.webServer.register(createHttpRoute({store})), 'design-reference: gallery API')
  ctx.tools.register({
    name:'design_reference_search',description:search,
    parameters:object({query:str,limit:{type:'integer',description:range}},['query']),
    output:output(object({query:str,total:{type:'number'},items:{type:'array',items:open},commit:str,indexId:str},[],true)),
    async execute({query,limit=3},exec){
      exec?.signal?.throwIfAborted()
      if (!Number.isSafeInteger(limit)) throw new Error(integer)
      const result = await store.search({query:query.trim().slice(0,512),limit:Math.max(1,Math.min(10,limit)),workspace:workspaceOf(ctx,exec)})
      return {...result,items:(result.items || []).map(({slug,name,sourceUrl,tags,reasons,summary,license})=>({slug,name,sourceUrl,tags:tags.map(t=>translateTag(t,lang)),reasons:reasons.map(t=>translateMessage(t,lang)),summary,license}))}
    }
  })
  ctx.tools.register({
    name:'design_reference_read',description:read,
    parameters:object({slug:str,fetch:{type:'boolean'},sectionId:str,offset:{type:'integer',description:offset},limit:{type:'integer',description:page}},['slug']),
    output:output(object({slug:str,available:{type:'boolean'},cacheStatus:str,text:str,sections:{type:'array',items:open}},[],true)),
    async execute(args,exec){exec?.signal?.throwIfAborted();validate('read',args);return store.read(args,exec?.signal)}
  })
  ctx.tools.register({
    name:'design_reference_preference',description:preference,
    parameters:object({action:{type:'string',enum:['get','set','clear']},slug:str},['action']),output:output(object({preference:{oneOf:[open,{type:'null'}]}},['preference'])),
    async execute({action,slug},exec){
      exec?.signal?.throwIfAborted()
      const args={workspace:workspaceOf(ctx,exec),action,...(slug!==undefined?{slug}:{})}
      if (!args.workspace) throw new Error(choose)
      validate('preference',args)
      return {preference:await store.preference(args)}
    }
  })
}
