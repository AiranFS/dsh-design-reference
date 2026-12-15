import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { build } from 'esbuild'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { apply } from '../lib/index.js'

export async function preview(dataDir=resolve('.preview/profile')) {
  let route
  const tools = new Map(), skills=[]
  await apply({tools:{register(tool){ tools.set(tool.name,tool) }},skills:{register(skill){skills.push(skill)}},
    effect:fn=>fn(),webServer:{register(data){route=data;return ()=>{}}}}, {dataDir})
  const {outputFiles} = await build({stdin:{contents:bootstrap,resolveDir:process.cwd(),loader:'jsx'},bundle:true,platform:'browser',write:false,define:{'process.env.NODE_ENV':'"production"'}})
  const app = await readFile('lib/client.js')
  const server = createServer((req,res)=>{
    if (req.url.startsWith('/design-reference/')) return route.handler(req,res)
    const file = {'/':html,'/host.js':outputFiles[0].contents,'/client.js':app}[req.url]
    if (!file) { res.writeHead(404);res.end();return }
    res.writeHead(200,{'Content-Type':req.url==='/'?'text/html; charset=utf-8':'application/javascript'})
    res.end(file)
  })
  await new Promise((done,fail)=>server.once('error',fail).listen(0,'127.0.0.1',done))
  return {server,url:'http://127.0.0.1:'+server.address().port,tools,skills}
}
const html='<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Design References · Preview</title><body style="background:#202028;color:white"><div id="root"></div><script src="/host.js"></script><script src="/client.js"></script></body></html>'
const bootstrap = `
import * as React from 'react'
import * as jsx from 'react/jsx-runtime'
import {createRoot} from 'react-dom/client'
const modules={'react':React,'react/jsx-runtime':jsx}
window.__ModuleLoader__={load({id,factory}){
  if(id!=='dsh-design-reference')throw Error(id)
  const ui=factory(name=>modules[name])
  const views=[]
  const slots={inject:(_,fn)=>fn(),register(spec,Component){views.push(<Component key={spec.name} {...spec.inject()} wide />)}}
  ui.apply({get:key=>key==='slots'?slots:null})
  createRoot(document.getElementById('root')).render(<>{views}</>)
}}
`
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) console.log((await preview()).url)
