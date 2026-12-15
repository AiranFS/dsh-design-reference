import test from 'node:test'
import assert from 'node:assert/strict'
import { createRequire } from 'node:module'
import { build } from 'esbuild'

async function helpers() {
  const result = await build({ stdin: { resolveDir: process.cwd(), contents:
    "export { createLanguageStore, labels } from './src/client/language'; export { copyDesign } from './src/client/detail'" },
    bundle: true, write: false, platform: 'node', format: 'cjs', jsx: 'automatic', packages: 'external' })
  const mod = { exports: {} }
  new Function('module','require',result.outputFiles[0].text)(mod, createRequire(import.meta.url))
  return mod.exports
}

test('manual choice survives host changes, auto resumes live host, document and browser hints', async () => {
  const { createLanguageStore } = await helpers()
  const data = new Map()
  const browser = Object.assign(new EventTarget(), {
    document: { documentElement: { lang: 'zh-TW' } }, navigator: { languages: ['ja-JP'] },
    localStorage: { getItem: key => data.get(key), setItem: (k,v) => data.set(k,v), removeItem: k => data.delete(k) }
  })
  let active = 'zh-CN', onHostChange
  const host = { getSnapshot: () => ({active}), subscribe(fn) { onHostChange = fn; return () => { onHostChange = null } } }
  const store = createLanguageStore(host, browser)
  const seen = []
  const unsubscribe = store.subscribe(() => seen.push(store.language()))
  assert.equal(store.language(), 'zh-CN')
  store.choose('ja')
  assert.deepEqual([...data.values()], ['ja'])
  active = 'en'; onHostChange()
  assert.equal(store.language(), 'ja')
  assert.equal(createLanguageStore(host, browser).mode(), 'ja')
  store.choose('auto')
  assert.equal(data.size, 0)
  assert.equal(store.language(), 'en')
  active = 'auto'; onHostChange()
  assert.equal(seen.at(-1), 'zh-TW')
  browser.document.documentElement.lang = ''
  browser.dispatchEvent(new Event('languagechange'))
  assert.equal(seen.at(-1), 'ja')
  unsubscribe()
  assert.equal(onHostChange, null)
  Object.defineProperty(browser, 'localStorage', { get() { throw Error('disabled') } })
  const transient = createLanguageStore(host, browser)
  transient.choose('en')
  assert.equal(transient.language(), 'en')
})

test('copy sends only summary and source to local clipboard and reports denial', async () => {
  const { copyDesign } = await helpers()
  const entry = { sourceUrl:'https://example.org/a', summary:{ colors:['#123456'] }, text:'private', tags:['极简'], workspace:'local' }
  let value
  assert.equal(await copyDesign(entry, { writeText: async text => { value = text } }), true)
  assert.deepEqual(JSON.parse(value), { sourceUrl:entry.sourceUrl, summary:entry.summary })
  assert.equal(await copyDesign(entry, { writeText: async () => { throw Error('denied') } }), false)
  assert.equal(await copyDesign(entry, null), false)
})

test('copy keeps independent license notices and attribution with the tokens', async () => {
  const { copyDesign } = await helpers()
  for (const license of [{ document:'MIT' }, { analyzedBy:'Example' }, { copying:'Give credit' },
    { repository:'MIT', document:'Custom', analyzedBy:'Studio', copying:'Attribute', reviewRequired:true, cacheAllowed:false }]) {
    let value
    await copyDesign({ license, summary:{}, sourceUrl:'https://example.org/ref' }, {writeText: async text => { value = text }})
    assert.deepEqual(JSON.parse(value).license, license)
  }
})

test('errors follow the current locale and preserve HTTP details', async () => {
  const { labels } = await helpers()
  assert.equal(labels('en').errorLabel('章节不存在'), 'Section not found')
  assert.equal(labels('zh-CN').errorLabel('HTTP 502'), '设计参考服务异常 (HTTP 502)')
  assert.match(labels('zh-TW').errorLabel('Failed to fetch'), /連線失敗/)
  assert.match(labels('ja').errorLabel('HTTP 500'), /サービスエラー.*500/)
})
