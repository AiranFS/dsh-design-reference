const prefix = '/design-reference'
function invalid(message, code = 'invalid-request', status = 400) {
  throw Object.assign(new Error(message), { code, status })
}
function readBody(req) {
  return new Promise((resolve, reject) => {
    let bytes = 0
    const chunks = []
    req.on('error', reject)
    req.on('aborted', () => reject(new Error('请求已结束')))
    req.on('data', part => {
      bytes += part.length
      if (bytes <= 16384) chunks.push(Buffer.from(part))
      else reject(Object.assign(new Error('请求过大'), {status:413}))
    })
    req.on('end', () => {
      try {
        const obj = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        if (!obj || typeof obj !== 'object' || Array.isArray(obj)) invalid('需要 JSON 对象')
        resolve(obj)
      } catch (e) { reject(e instanceof SyntaxError ? Object.assign(new Error('JSON 格式错误'), {code:'invalid-json'}) : e) }
    })
  })
}
export function validate(action, args) {
  const allowed = {read:['slug','fetch','sectionId','offset','limit'], preference:['action','workspace','slug'], update:['action','commit','indexId']}[action]
  for (const [key,v] of Object.entries(args)) {
    if (!allowed.includes(key)) invalid('未知字段 ' + key)
    if (key === 'fetch' ? typeof v !== 'boolean' : ['limit','offset'].includes(key) ? !Number.isSafeInteger(v) || v < (key==='offset'?0:1) : typeof v !== 'string' || !v.trim() || v.length > 4096) invalid('字段无效 ' + key)
  }
  if ((action === 'read' || args.action === 'set') && !args.slug) invalid('需要 slug')
  if (action === 'preference' && (!args.workspace || !['get','set','clear'].includes(args.action))) invalid('需要明确项目和偏好操作')
  if (action === 'update') {
    if (!['check','apply','rollback'].includes(args.action)) invalid('未知更新操作')
    if (args.commit && !/^[a-f0-9]{40}$/.test(args.commit)) invalid('请输入完整提交 SHA')
    if (args.action === 'apply' && !args.commit) invalid('请先检查版本')
    if (args.action === 'rollback' && !args.indexId) invalid('请选择回退版本')
  }
}
export function createHttpRoute({store,ready}) {
  async function serve(req) {
    const url = new URL(req.url, 'http://local')
    const path = url.pathname.slice((prefix+'/api/').length)
    const params = url.searchParams
    if (!url.pathname.startsWith(prefix+'/api/')) invalid('路径无效','not-found',404)
    if (req.method === 'GET' && ['search','status','gallery'].includes(path)) {
      await ready
      const workspace = params.get('workspace')?.trim() || undefined
      if (path === 'status') {
        const { entries, ...status } = await store.status(workspace)
        return status
      }
      const query = (params.get('q') || '').trim().slice(0,512)
      const limit = Math.max(1,Math.min(200,Number(params.get('limit')) || 200))
      if (path === 'gallery') return store.gallery({query,limit,workspace})
      return store.search({query,limit,workspace,browse:!query})
    }
    if (req.method !== 'POST' || !['preference','read','update'].includes(path)) invalid('路径无效','not-found',404)
    const origin = req.headers.origin
    if (origin && origin !== 'http://'+req.headers.host && origin !== 'https://'+req.headers.host) invalid('来源无效','origin',403)
    if (!/^application\/json(?:\s*;|$)/i.test(req.headers['content-type'] || '')) invalid('需要 application/json','content-type',415)
    const body = await readBody(req)
    validate(path,body)
    await ready
    return store[path](body)
  }
  return {kind:'prefix',path:prefix,handler(req,res){
    const reply = (status,data) => {
      if (res.destroyed || res.writableEnded) return
      const json = JSON.stringify(data)
      res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'})
      res.end(json)
    }
    void serve(req).then(value=>reply(200,{ok:true,value})).catch(e=>{
      const hidden = e.syscall || e.path
      reply(Number.isInteger(e.status) ? e.status : 400,{ok:false,error:{code:e.code || 'request-error',message:hidden?'本地数据读写失败':e.message}})
    })
  }}
}
