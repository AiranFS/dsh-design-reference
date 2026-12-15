import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { build } from 'esbuild'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const entry = 'src/client/index.tsx'
let client
async function load() {
  assert.ok(existsSync(entry), 'client entry must exist before loading the gallery')
  if (!client) {
    const result = await build({ entryPoints: [entry], bundle: true, write: false, platform: 'node',
      format: 'cjs', jsx: 'automatic', loader: { '.css': 'text' }, packages: 'external' })
    const mod = { exports: {} }
    new Function('module', 'require', result.outputFiles[0].text)(mod, createRequire(import.meta.url))
    client = mod.exports
  }
  return client
}
const linear = {
  slug: 'linear.app', name: 'Linear', sourceUrl: 'https://example.org/linear',
  summary: { colors: ['#123456', '#abcdef'], typography: ['Inter 16px'], spacing: ['8px'], radius: ['6px'], components: ['Card'] },
  tags: ['极简'], sections: [{ id: 'fonts', title: 'Fonts' }], license: { reviewRequired: true, cacheAllowed: false },
  reasons: ['名称匹配'],
}
async function render(props = {}) {
  const { DesignReferenceGallery } = await load()
  return renderToStaticMarkup(React.createElement(DesignReferenceGallery, { locale: 'zh-CN', initialItems: [linear], ...props }))
}

test('gallery renders dark, accessible and offline with indexed metadata', async () => {
  const html = await render({ workspace: 'E:/project', initialStatus: { total: 1, commit: 'abcdef12345' } })
  for (const value of ['role="dialog"', 'aria-modal="true"', 'data-theme="dark"', '设计参考', 'Linear', '极简', '名称匹配',
    '#123456', 'Inter 16px', '8px', '6px', 'Card', 'https://example.org/linear', 'Fonts', '仅读取缓存', '读取原文', '内存', '配色示意',
    'E:/project', '设为项目参考', '清除偏好', '检查更新', '应用更新', '回退', '<style>', '@media']) {
    assert.ok(html.includes(value), value)
  }
})
test('light gallery escapes upstream values and excludes unsafe CSS and source links', async () => {
  const html = await render({ initialTheme: 'light', initialItems: [{ ...linear, name: '<script>bad()</script>',
    sourceUrl: 'javascript:alert(1)', summary: { colors: ['url(https://invalid.example)'] } }] })
  assert.match(html, /data-theme="light"/)
  assert.match(html, /&lt;script&gt;/)
  assert.doesNotMatch(html, /<script>|javascript:|url\(https:\/\/invalid/)
  assert.match(await render({initialItems: []}), /没有匹配/)
})
test('two slots share one store and resolve the available workspace on demand', async () => {
  const { apply, inject } = await load()
  assert.deepEqual(inject, ['slots'])
  const entries = new Map()
  const slots = { inject: (name, register) => register(), register: (opts, component) => entries.set(opts.name, { opts, component }) }
  apply({get: key => ({slots, locale: 'zh-CN', workingDirectory: 'E:/test'})[key]})
  assert.deepEqual([...entries.keys()], ['sidebar.footer.action', 'shell.overlay'])
  const sidebar = entries.get('sidebar.footer.action'), overlay = entries.get('shell.overlay')
  const props = overlay.opts.inject()
  assert.equal(props.store, sidebar.opts.inject().store)
  assert.equal(props.getWorkspace(), 'E:/test')
  const output = () => renderToStaticMarkup(React.createElement(overlay.component, props))
  assert.equal(output(), '')
  props.store.open()
  assert.match(output(), /role="dialog"/)
  props.store.close()
  assert.equal(output(), '')
  const button = wide => renderToStaticMarkup(React.createElement(sidebar.component, { ...sidebar.opts.inject(), wide }))
  assert.match(button(true), />设计参考<\/span>/)
  assert.match(button(false), /aria-label="设计参考"/)
  assert.doesNotMatch(button(false), />设计参考</)
})

test('entry-level licensing remains visible independently of repository terms', async () => {
  const html = await render({initialItems:[{...linear,license:{repository:'MIT',document:'Custom license',copying:'Keep original attribution',reviewRequired:true}}]})
  assert.ok(html.includes('Custom license'))
  assert.ok(html.includes('Keep original attribution'))
  for (const [locale, label] of [['en','Analyzed by'],['zh-CN','分析者'],['zh-TW','分析者'],['ja','分析者']]) {
    const detail = await render({locale, initialItems:[{...linear, license:{analyzedBy:'Example Studio'}}]})
    assert.ok(detail.includes(label + ' · Example Studio'), locale)
  }
  assert.ok(html.includes('MIT'))
})
test('HTTP adapter uses explicit reads, scoped preferences and pinned update commands', async () => {
  const { createGalleryApi } = await load()
  const requests = []
  const api = createGalleryApi(async (url, init) => {
    requests.push([url, init.method, init.body && JSON.parse(init.body)])
    return Response.json({ok: true, value: null})
  })
  await api.status('E:/test')
  await api.search('a & b')
  await api.search('')
  await api.read({slug:'linear.app',fetch:false,offset:0,limit:3000})
  assert.equal(await api.preference({workspace:'E:/test',action:'clear'}), null)
  await api.update({action:'check'})
  await api.update({action:'apply',commit:'abc'})
  await api.update({action:'rollback',indexId:'prev'})
  assert.deepEqual(requests.map(r => r[0]), ['status?workspace=E%3A%2Ftest','search?q=a+%26+b&limit=200','search?q=&limit=200',
    'read','preference','update','update','update'].map(r => '/design-reference/api/' + r))
  assert.deepEqual(requests.slice(3).map(r => r[2]), [{slug:'linear.app',fetch:false,offset:0,limit:3000},
    {workspace:'E:/test',action:'clear'},{action:'check'},{action:'apply',commit:'abc'},{action:'rollback',indexId:'prev'}])
  assert.deepEqual(requests.map(r => r[1]), ['GET','GET','GET','POST','POST','POST','POST','POST'])
  await assert.rejects(createGalleryApi(async () => Response.json({ ok:false,error:{message:'offline'} })).status(), /offline/)
  await assert.rejects(createGalleryApi(async () => new Response('oops',{status:502})).status(), /502/)
})

test('SSR defaults to English and translates text without changing tag values', async () => {
  const html = await render({ locale: undefined, initialStatus: { total: 4 } })
  for (const text of ['lang="en"', 'Design References', 'aria-label="Language"', 'class="dr-language"',
    'value="auto" selected=""', 'value="极简">Minimalist</option>', 'Name match', '1 of 4', 'Copy design tokens',
    'aria-label="Search design references"', 'Project preferences', 'Check for updates', 'Light theme',
    'Palette preview', 'Weekly briefing', 'Read from cache', 'in memory only', 'document license']) {
    assert.ok(html.includes(text), text)
  }
  assert.doesNotMatch(html, /设计参考|名称匹配|每周简报/)
})

test('each locale covers gallery controls, accessibility, sample and empty state', async () => {
  for (const [locale, title, language, close, copy, weekly, empty] of [
    ['en','Design References','Language','Close gallery','Copy design tokens','Weekly briefing','No matching'],
    ['zh-CN','设计参考','语言','关闭图库','复制设计参数','每周简报','没有匹配'],
    ['zh-TW','設計參考','語言','關閉圖庫','複製設計參數','每週簡報','沒有符合'],
    ['ja','デザイン参考集','言語','ギャラリーを閉じる','デザイン値をコピー','週間ニュース','一致する']
  ]) {
    const html = await render({locale})
    for (const text of ['lang="'+locale+'"', title, 'aria-label="'+language+'"', 'aria-label="'+close+'"', copy, weekly,
      'value="en"','value="zh-CN"','value="zh-TW"','value="ja"']) assert.ok(html.includes(text), locale+' '+text)
    assert.ok((await render({locale,initialItems:[]})).includes(empty), locale)
  }
})

test('sidebar still renders independently with only a visibility store', async () => {
  const { SidebarAction } = await load()
  const store = { subscribe: () => () => {}, snapshot: () => false, open() {} }
  const html = renderToStaticMarkup(React.createElement(SidebarAction, {store}))
  assert.match(html, /aria-label="Design References"/)
})

test('host language is shared by sidebar, slot label and overlay', async () => {
  const { apply } = await load()
  const entries = new Map()
  const slots = { inject: (_, register) => register(), register: (opts, component) => entries.set(opts.name, { opts, component }) }
  apply({ get: key => ({slots, i18n: { language: 'ja-JP' }})[key] })
  const sidebar = entries.get('sidebar.footer.action'), overlay = entries.get('shell.overlay')
  assert.equal(sidebar.opts.label(), 'デザイン参考集')
  const display = slot => renderToStaticMarkup(React.createElement(slot.component, slot.opts.inject()))
  assert.match(display(sidebar), /aria-label="デザイン参考集"/)
  overlay.opts.inject().store.open()
  assert.match(display(overlay), /lang="ja"/)
})
