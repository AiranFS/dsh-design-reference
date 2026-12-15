import test from 'node:test'
import assert from 'node:assert/strict'
import { hostFetch } from '../src/host/web.js'
import { gitSource } from '../src/core/source.js'
import { createHash } from 'node:crypto'
const commit='1'.repeat(40)
const source='# Demo & <text>\n'
const size=Buffer.byteLength(source)
const row={path:'design-md/demo/DESIGN.md',size,blobSha:createHash('sha1').update('blob '+size+'\0'+source).digest('hex')}
test('host transport decodes Chromium pre wrapper only and verifies the original bytes',async()=>{
  let content='<html><body><pre style="white-space:pre"># Demo &amp; &lt;text&gt;\r\n</pre></body></html>'
  const web={fetch:async({url},signal)=>{assert.ok(signal);return {url,statusCode:200,body:{kind:'html',content},truncated:false}}}
  const git=gitSource('VoltAgent/awesome-design-md',hostFetch(()=>web))
  assert.equal(await git.raw(commit,row),source)
  content=source
  assert.equal(await git.raw(commit,row),source)
  content='invalid'
  await assert.rejects(git.raw(commit,row),/blob/)
  content='<html><body><pre>'+JSON.stringify({sha:commit})+'</pre></body></html>'
  assert.equal(await git.main(),commit)
})
test('truncated host response is rejected, and missing Web service uses the supplied native transport',async()=>{
  const read=hostFetch(()=>({fetch:async()=>({truncated:true})}))
  await assert.rejects(read('https://api.github.com/'),/截断/)
  const native=hostFetch(()=>undefined,async()=>new Response('hello'))
  assert.equal(await (await native('https://api.github.com/')).text(),'hello')
  const malformed=hostFetch(()=>({fetch:async()=>({statusCode:200,truncated:false,body:null})}))
  await assert.rejects(malformed('https://api.github.com/'),/响应格式/)
  let called=false
  const aborted=hostFetch(()=>({fetch:async()=>{called=true;return {statusCode:200,truncated:false,body:{kind:'text',content:'ok'}}}}))
  const c=new AbortController();c.abort(new DOMException('stop','AbortError'))
  await assert.rejects(aborted('https://api.github.com/',{signal:c.signal}),{name:'AbortError'})
  assert.equal(called,false)
})
