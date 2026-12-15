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
  let redraw=()=>{}
  const slots={inject:(_,fn)=>fn(),register(spec,Component){
    if(views.has(spec.name))throw Error('Duplicate slot: '+spec.name)
    views.set(spec.name,{spec,Component});redraw()
    return ()=>{views.delete(spec.name);redraw()}
  }}
  const layout={selectPanel:id=>show(id)}
  const params=new URLSearchParams(location.search)
  ui.apply({get:key=>({slots,layout,workingDirectory:params.get('workspace')})[key]})
  const {spec:panel,Component:Panel}=views.get('main')
  const root=createRoot(document.getElementById('root'))
  const zh=navigator.language.startsWith('zh')
  const integrations=params.has('integrations')
  let active=null,session='first'
  function slot(name){const item=views.get(name);return item && <item.Component {...item.spec.inject(session)}/>}
  function show(id){
    active=id
    const current=active===panel.key
    const row=views.get('sidebar.panellist')
    if(row && row.spec.id!==panel.key)throw Error('Mismatched panel')
    root.render(<><aside><nav>{row && <button className="panelRow" aria-label={row.spec.label()} aria-current={current?'page':undefined} onClick={()=>show(panel.key)}><row.Component active={current} size={18}/><span>{row.spec.label()}</span></button>}</nav><h2>{zh?'工作区':'Workspaces'}</h2>
      {integrations && <><button id="settings" onClick={()=>show('settings')}>设置</button><button id="chat" onClick={()=>show(null)}>会话</button></>}
      </aside><main>{current ? <Panel {...panel.inject()}/> : integrations && (active==='settings' ? slot('settings.section') :
        <div style={{padding:16,display:'flex',flexDirection:'column',justifyContent:'flex-end',height:'90vh',colorScheme:'dark'}}>
          <textarea aria-label="草稿"/><div style={{display:'flex',justifyContent:'center',marginTop:6}}>{slot('conversation.input.left')}</div>
        </div>)}</main></>)
  }
  redraw=()=>show(active)
  window.switchSession=id=>{session=id;show(null)}
  // Exercise host navigation without wiring a plugin-specific close action.
  window.selectPreviewPanel = show
  show(null)
}}
`
if (process.argv[1] && pathToFileURL(process.argv[1]).href===import.meta.url) console.log((await preview()).url)
