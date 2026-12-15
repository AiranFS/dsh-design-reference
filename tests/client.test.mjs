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
  assert.doesNotMatch(html, /上一项|下一项/)
  for (const value of ['role="region"', 'dr-hero-copy', 'dr-expand', 'data-appearance="reference"', '设计参考', 'Linear', '极简', '名称匹配',
    '#123456', 'Inter 16px', '8px', '6px', 'Card', 'https://example.org/linear', 'Fonts', '仅读取缓存', '读取原文', 'dr-logo', 'dr-art', '展开交互示例',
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
test('one native launcher above the workspace opens the matching main panel', async () => {
  const { apply, inject } = await load()
  assert.ok(inject.includes('slots') && !inject.includes('layout'))
  const entries = new Map(), calls=[]
  const slots = { inject: (_, register) => register(), register: (opts, component) => entries.set(opts.name, { opts, component }) }
  apply({get: key => ({slots,layout:{selectPanel:id=>calls.push(id)},locale:'zh-CN',workingDirectory:'E:/test'})[key]})
  assert.deepEqual([...entries.keys()].sort(), ['conversation.input.left','main','settings.section','sidebar.panellist'])
  const sidebar = entries.get('sidebar.panellist'), main = entries.get('main')
  assert.equal(sidebar.opts.id,main.opts.key)
  assert.equal(sidebar.opts.label(),'设计参考')
  assert.match(renderToStaticMarkup(React.createElement(sidebar.component,{size:16,active:true})),/<svg/)
  const props=main.opts.inject()
  assert.equal(props.workspace,'E:/test')
  const content=renderToStaticMarkup(React.createElement(main.component,props))
  assert.match(content,/role="region"/);assert.doesNotMatch(content,/<dialog/)
  assert.equal(props.onClose,undefined);assert.deepEqual(calls,[])
  assert.match(content,/dr-skeleton/)
  assert.doesNotMatch(content,/autofocus|aria-label="关闭图库"/)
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

test('gallery cache keeps one workspace, ignores typed queries and drops stale writes', async () => {
  const {createGalleryApi} = await load()
  let release
  const api = createGalleryApi(async (url,options)=>{
    if (url.includes('workspace=slow')) await new Promise(resolve=>{release=resolve})
    return Response.json({ok:true,value:{items:[linear],status:{total:1}}})
  })
  const controller=new AbortController()
  const first=await api.gallery('', 'one', controller.signal)
  assert.equal(api.peek('one'),first)
  assert.equal(api.peek('two'),undefined)
  await api.gallery('Linear','one',controller.signal)
  assert.equal(api.peek('one'),first)
  await api.gallery('','two',controller.signal)
  assert.equal(api.peek('one'),undefined)
  const pending=api.gallery('','slow',controller.signal)
  await api.preference({workspace:'two',action:'clear'})
  release();await pending
  assert.equal(api.peek('slow'),undefined)
  assert.equal(api.peek('two'),undefined)
  const aborted=api.gallery('','slow',controller.signal)
  controller.abort();release()
  await assert.rejects(aborted,{name:'AbortError'})
  assert.equal(api.peek('slow'),undefined)
})

test('SSR defaults to English and translates text without changing tag values', async () => {
  const html = await render({ locale: undefined, initialStatus: { total: 4 } })
  for (const text of ['lang="en"', 'Design References', 'aria-label="Language"', 'class="dr-language"',
    'value="auto" selected=""', 'value="极简">Minimalist</option>', 'Name match', '1 of 4', 'Copy design tokens',
    'aria-label="Search design references"', 'Project preferences', 'Check for updates', 'Light theme', 'Follow reference',
    'Interactive examples', 'Read from cache', 'role="tabpanel"']) {
    assert.ok(html.includes(text), text)
  }
  assert.doesNotMatch(html, /设计参考|名称匹配|每周简报/)
})

test('each locale covers gallery controls, accessibility, sample and empty state', async () => {
  for (const [locale, title, language, close, copy, expand, empty] of [
    ['en','Design References','Language','Close gallery','Copy design tokens','Interactive examples','No matching'],
    ['zh-CN','设计参考','语言','关闭图库','复制设计参数','展开交互示例','没有匹配'],
    ['zh-TW','設計參考','語言','關閉圖庫','複製設計參數','展開互動範例','沒有符合'],
    ['ja','デザイン参考集','言語','ギャラリーを閉じる','デザイン値をコピー','操作例を開く','一致する']
  ]) {
    const html = await render({locale})
    assert.ok(!html.includes('aria-label="'+close+'"'))
    assert.ok(html.includes('<span>'+language+'</span><select class="dr-language"'),locale+' visible language label')
    assert.match(html,/class="dr-art"/)
    assert.match(html,/class="dr-logo"/)
    assert.match(html,/role="tab" aria-selected="true"|role="tab"[^>]+aria-selected="true"/)
    for (const text of ['lang="'+locale+'"', title, 'aria-label="'+language+'"', copy, expand,
      'value="en"','value="zh-CN"','value="zh-TW"','value="ja"']) assert.ok(html.includes(text), locale+' '+text)
    assert.ok((await render({locale,initialItems:[]})).includes(empty), locale)
  }
})

test('the host label and gallery both follow the DSH locale',async()=>{
  const {apply}=await load(), entries=new Map()
  const slots={inject:(_,fn)=>fn(),register:(opts,component)=>entries.set(opts.name,{opts,component})}
  apply({get:key=>({slots,layout:{},locale:{getSnapshot:()=>({active:'ja-JP'})}})[key]})
  assert.equal(entries.get('sidebar.panellist').opts.label(),'デザイン参考集')
  const panel=entries.get('main')
  assert.match(renderToStaticMarkup(React.createElement(panel.component,panel.opts.inject())),/lang="ja"/)
})

test('main gallery and composer dock share one GalleryApi instance for cache synchronization',async()=>{
  const {apply}=await load(), entries=new Map()
  const slots={inject:(_,fn)=>fn(),register:(opts,component)=>entries.set(opts.name,{opts,component})}
  apply({get:key=>({slots,layout:{},locale:'en',workingDirectory:'E:/shared'})[key]})
  const mainProps=entries.get('main').opts.inject()
  const dockProps=entries.get('conversation.input.left').opts.inject('session-1')
  assert.ok(mainProps.api && dockProps.api)
  assert.equal(mainProps.api,dockProps.api)
})
