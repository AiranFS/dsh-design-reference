import test from 'node:test'
import assert from 'node:assert/strict'
import { EventEmitter } from 'node:events'
import { createHttpRoute } from '../src/host/http.js'

function response() {
  const res = new EventEmitter()
  res.headers = {}
  res.writeHead = (status, headers) => { res.statusCode = status; res.headers = headers }
  res.end = body => { res.body = body ?? ''; res.writableEnded = true }
  return res
}
async function request(route, method, url, body) {
  const req = new EventEmitter()
  req.method = method
  req.url = url
  req.headers = { 'content-type': 'application/json' }
  const res = response()
  route.handler(req, res)
  if (body !== undefined) {
    req.emit('data', Buffer.from(JSON.stringify(body)))
  }
  req.emit('end')
  for (let i = 0; i < 50 && !res.writableEnded; i++) await new Promise(resolve => setTimeout(resolve, 2))
  return { status: res.statusCode, json: res.body ? JSON.parse(res.body) : null }
}

test('gallery accepts a bounded request and passes workspace to the combined read', async () => {
  const store = { gallery(args) {return args} }
  const route = createHttpRoute({store,ready:Promise.resolve()})
  const found = await request(route,'GET','/design-reference/api/gallery?workspace=E%3A%2Fproject&q=Linear&limit=500')
  assert.deepEqual(found.json,{ok:true,value:{workspace:'E:/project',query:'Linear',limit:200}})
})

test('HTTP search and preference use the same JSON envelope', async () => {
  const calls = []
  const store = {
    async search(args) { calls.push(args); return { results: [{ slug: 'linear.app' }] } },
    async preference(args) { return { workspace: args.workspace, action: args.action } },
  }
  const route = createHttpRoute({ store, ready: Promise.resolve() })
  const found = await request(route, 'GET', '/design-reference/api/search?q=Linear&workspace=E%3A%2Fp')
  assert.equal(found.status, 200)
  assert.equal(found.json.ok, true)
  assert.equal(found.json.value.results[0].slug, 'linear.app')
  assert.equal(calls[0].workspace, 'E:/p')
  const saved = await request(route, 'POST', '/design-reference/api/preference', { action: 'set', slug: 'linear.app', workspace: 'E:/p' })
  assert.equal(saved.json.value.action, 'set')
})

test('HTTP rejects unknown routes and invalid JSON without invoking the store', async () => {
  const route = createHttpRoute({ store: {}, ready: Promise.resolve() })
  const unpinned = await request(route, 'POST', '/design-reference/api/update', {action:'apply'})
  assert.equal(unpinned.json.error.code,'invalid-request')
  const missing = await request(route, 'GET', '/design-reference/nope')
  assert.equal(missing.status, 404)
  assert.equal(missing.json.ok, false)
  const req = new EventEmitter()
  req.method = 'POST'
  req.url = '/design-reference/api/read'
  req.headers = { 'content-type': 'application/json' }
  const res = response()
  route.handler(req, res)
  req.emit('data', Buffer.from('{bad'))
  req.emit('end')
  for (let i = 0; i < 50 && !res.writableEnded; i++) await new Promise(resolve => setTimeout(resolve, 2))
  assert.equal(res.statusCode, 400)
  assert.equal(JSON.parse(res.body).error.code, 'invalid-json')
})
