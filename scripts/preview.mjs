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
    const file = {'/':html,'/host.js':outputFiles[0].contents,'/client.js':app}[req.url.split('?')[0]]
    if (!file) { res.writeHead(404);res.end();return }
    res.writeHead(200,{'Content-Type':req.url.split('?')[0]==='/'?'text/html; charset=utf-8':'application/javascript'})
    res.end(file)
  })
  await new Promise((done,fail)=>server.once('error',fail).listen(0,'127.0.0.1',done))
  return {server,url:'http://127.0.0.1:'+server.address().port,tools,skills}
}
const html=`<!doctype html><html><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Design References · Preview</title>
<style>
body{margin:0;background:#17181a;color:#eee;font:14px system-ui}#root{display:flex;height:100dvh}main{min-width:0;flex:1;height:100%}
aside{box-sizing:border-box;width:202px;padding:20px 10px;border-right:1px solid #36373c;background:#121315}
aside button{display:flex;align-items:center;gap:8px;text-align:left;font:inherit;color:inherit;border:0;padding:10px;width:100%;background:transparent;cursor:pointer;border-radius:7px}
aside button:hover,aside button:focus-visible,aside button[aria-current]{background:#33353a}aside button:hover{background:#41444a}
aside h2{font-size:12px;font-weight:500;color:#9d9fa6;margin:20px 10px}
@media(max-width:680px){aside{width:44px;padding:8px 2px}aside h2,aside span{display:none}}
</style><div id="root"></div><script src="/host.js"></script><script src="/client.js"></script></html>`
const bootstrap = `
import * as React from 'react'
import * as jsx from 'react/jsx-runtime'
import {createRoot} from 'react-dom/client'
const modules={'react':React,'react/jsx-runtime':jsx}
window.__ModuleLoader__={load({id,factory}){
  if(id!=='dsh-design-reference')throw Error(id)
  const ui=factory(name=>modules[name])
  const views=new Map()
  const slots={inject:(_,fn)=>fn(),register(spec,Component){views.set(spec.name,{spec,Component})}}
  const layout={selectPanel:id=>show(id)}
  ui.apply({get:key=>({slots,layout,workingDirectory:new URLSearchParams(location.search).get('workspace')})[key]})
  const {spec:row,Component:Icon}=views.get('sidebar.panellist')
  const {spec:panel,Component:Panel}=views.get('main')
  if(row.id!==panel.key)throw Error('Mismatched panel')
  const root=createRoot(document.getElementById('root'))
  const zh=navigator.language.startsWith('zh')
  function show(active){
    const current=active===panel.key
    root.render(<><aside><nav><button className="panelRow" aria-label={row.label()} aria-current={current?'page':undefined} onClick={()=>show(panel.key)}><Icon active={current} size={18}/><span>{row.label()}</span></button></nav><h2>{zh?'工作区':'Workspaces'}</h2></aside>
      <main>{current && <Panel {...panel.inject()}/>}</main></>)
  }
  // Exercise host navigation without wiring a plugin-specific close action.
  window.selectPreviewPanel = show
  show(null)
}}
`
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) console.log((await preview()).url)
