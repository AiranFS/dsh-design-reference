import { chromium } from 'playwright-core'
import { mkdtemp,mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { preview } from './preview.mjs'
await mkdir('.preview',{recursive:true})
const data=await mkdtemp(resolve('.preview/browser-'))
const {server,url,tools,skills}=await preview(data)
let browser
try {
  assert.equal(tools.size,3);assert.equal(skills.length,1)
  browser=await chromium.launch({channel:'chrome',headless:true})
  for (const width of [1440,390]) {
    const page=await browser.newPage({viewport:{width,height:900},locale:'zh-CN'})
    page.setDefaultTimeout(5000)
    const errors=[],writes=[]
    page.on('pageerror',e=>errors.push(e.message))
    page.on('request',r=>{if(r.method()==='POST') writes.push(r.url())})
    const click=name=>page.getByRole('button',{name,exact:true}).click()
    await page.goto(url)
    const launcher=page.locator('aside button')
    const color=locator=>locator.evaluate(x=>getComputedStyle(x).backgroundColor)
    const idle=await color(launcher)
    await launcher.hover();assert.notEqual(await color(launcher),idle)
    await click('设计参考')
    assert.equal(await launcher.getAttribute('aria-current'),'page')
    await page.waitForFunction(()=>document.querySelectorAll('.dr-card').length===134)
    assert.equal(writes.length,0)
    assert.equal(await page.evaluate(()=>innerWidth),width)
    const overflow=()=>page.evaluate(()=>Array.from(document.querySelectorAll('.dr-gallery,.dr-grid,.dr-detail,.dr-body')).filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.scrollWidth,e.clientWidth]))
    assert.deepEqual(await overflow(),[])
    const card=page.locator('.dr-card').nth(1)
    const original=await color(card);await card.hover()
    await card.evaluate((c,b)=>new Promise((resolve,reject)=>{let i=0;const check=()=>getComputedStyle(c).backgroundColor!==b?resolve():++i===40?reject(Error('hover')):requestAnimationFrame(check);check()}),original)
    await page.screenshot({path:'.preview/gallery-'+width+'.png'})
    await page.getByRole('searchbox').fill('Linear')
    await page.locator('h2').filter({hasText:'Linear'}).waitFor()
    await page.locator('.dr-card').first().click()
    await page.getByText('#5e6ad2',{exact:true}).first().waitFor()
    const chart=page.locator('.dr-chart polyline')
    const initial=await chart.getAttribute('points');await page.locator('.dr-metrics button').last().click()
    assert.notEqual(await chart.getAttribute('points'),initial)
    await click('表单');const input=page.locator('.dr-demo-form input').first();await input.fill('');assert.ok(await page.locator('.dr-demo [type=submit]').isDisabled())
    await input.fill('Local demo');await page.locator('.dr-demo input[type=checkbox]').uncheck();await click('保存')
    assert.match(await page.locator('.dr-demo [role=status]').innerText(),/Local demo/)
    await click('动态');assert.equal(await page.locator('.dr-demo li').count(),3)
    await click('已完成');assert.equal(await page.locator('.dr-demo li').count(),1)
    await click('返回');assert.equal(writes.length,0)
    await click('仅读取缓存')
    await page.getByText('尚未缓存',{exact:true}).waitFor()
    await click('切换亮色')
    assert.deepEqual(await overflow(),[])
    await page.screenshot({path:'.preview/detail-'+width+'.png'})
    await page.locator('summary').first().click()
    const workspace=resolve(data,'test-'+width)
    await page.getByPlaceholder('输入项目绝对路径').fill(workspace)
    await click('设为项目参考')
    await page.getByText(/已保存项目参考/).waitFor()
    const get=()=>tools.get('design_reference_preference').execute({action:'get'},{agent:{session:{header:{cwd:workspace}}}})
    assert.equal((await get()).preference.slug,'linear.app')
    await click('清除偏好')
    await page.getByText(/已清除项目偏好/).waitFor()
    assert.equal((await get()).preference,null)
    await page.keyboard.press('Escape');await page.locator('.dr-gallery').waitFor({state:'hidden'})
    assert.deepEqual(errors,[])
    console.log('PASS',width,'px, 134 items, theme, search, cache miss, set/get/clear, Escape')
    await page.close()
  }
  for (const [locale,lang,query] of [
    ['en-US','en','dark tech dashboard'],['zh-CN','zh-CN','深色科技感仪表盘'],
    ['zh-HK','zh-TW','深色科技感儀表板'],['ja-JP','ja','ダーク系のテックダッシュボード'],['fr-FR','fr','Linear'],['pt-PT','pt-BR','Linear'],['de-AT','de','Linear'],['ko-KR','ko','Linear'],
    ['it-IT','it','Linear'],['es-MX','es','Linear'],['ru-RU','ru','Linear'],['id-ID','id','Linear'],['sv-SE','en','Linear']
  ]) {
    const page=await browser.newPage({viewport:{width:1440,height:940},locale,permissions:['clipboard-read','clipboard-write']})
    page.setDefaultTimeout(6000)
    const errors=[]
    page.on('pageerror',e=>errors.push(e.message))
    const open=async()=>{await page.locator('aside button').click();await page.waitForFunction(()=>document.querySelectorAll('.dr-card').length===134)}
    const expectLang=code=>page.locator('.dr-gallery[lang="'+code+'"]').waitFor()
    await page.goto(url);await open();await expectLang(lang)
    await page.getByRole('searchbox').fill(query)
    await page.locator('h2').filter({hasText:'Linear'}).waitFor()
    if(locale==='zh-CN') await page.screenshot({path:'.preview/workspace.png'})
    if(locale==='en-US') await page.locator('.dr-gallery').screenshot({path:process.argv.includes('--screenshot')?'docs/gallery.png':'.preview/gallery-en.png'})
    await page.locator('.dr-copy').click()
    const data=JSON.parse(await page.evaluate(()=>navigator.clipboard.readText()))
    assert.ok(data.sourceUrl.includes('linear.app'));assert.ok(data.summary.colors.includes('#5e6ad2'))
    await page.setViewportSize({width:390,height:870})
    const spill=await page.evaluate(()=>[...document.querySelectorAll('.dr-gallery,.dr-top,.dr-body,.dr-detail,.dr-grid')].filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>[e.className,e.scrollWidth,e.clientWidth]))
    assert.deepEqual(spill,[],locale)
    for(const index of [1,2]){
      await page.locator('.dr-switcher button').nth(index).click()
      const example=page.locator('.dr-demo')
      assert.ok(await example.evaluate(el=>el.scrollWidth<=el.clientWidth+1),locale+' '+index)
      if(locale==='zh-CN')await example.screenshot({path:'.preview/example-'+index+'.png'})
    }
    const choice=lang==='en'?'ja':'en'
    await page.selectOption('select.dr-language',choice);await expectLang(choice)
    await page.reload();await open();await expectLang(choice)
    await page.selectOption('select.dr-language','auto');await expectLang(lang)
    await page.evaluate(()=>document.documentElement.lang='zh-TW');await expectLang('zh-TW')
    assert.deepEqual(errors,[]);console.log('PASS',locale,lang,'auto, JSON, 390px, override, reload, reset, live change')
    await page.close()
  }
} finally {await browser?.close();server.close()}
