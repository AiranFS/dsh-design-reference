import { chromium } from 'playwright-core'
import { preview } from './preview.mjs'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { mkdtemp, mkdir } from 'node:fs/promises'
await mkdir('.preview',{recursive:true})
const dir=await mkdtemp(resolve('.preview/navigation-'))
const {server,url}=await preview(dir)
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const page=await browser.newPage({locale:'zh-CN',viewport:{width:1440,height:900}})
  const errors=[],requests=[]
  page.on('pageerror',e=>errors.push(e.message)); page.on('crash',()=>errors.push('renderer crash'))
  page.on('request',req=>{if(req.url().includes('/design-reference/api/')) requests.push(req.url())})
  page.setDefaultTimeout(6000)
  await page.goto(url+'/?workspace='+encodeURIComponent(dir))
  await page.locator('aside button').waitFor()
  await page.evaluate(()=>{
    document.body.setAttribute('data-we-wallpaper','')
    document.body.style.background='radial-gradient(ellipse at 15% 90%,#a8306b,transparent 52%),radial-gradient(ellipse at 85% 10%,#21758e,transparent 44%),linear-gradient(120deg,#271a50,#15162c)'
  })
  const baseline=process.argv.includes('--baseline')
  const metrics=await page.evaluate(async baseline=>{
    const wait=async fn=>{const end=performance.now()+4500;while(!fn()){
      if(performance.now()>end)throw Error('navigation timed out')
      await new Promise(requestAnimationFrame)
    }}
    const enter=[],exit=[],nodes=[]
    for(let i=0;i<(baseline?8:50);i++){
      const start=performance.now()
      document.querySelector('aside button').click()
      await wait(()=>document.querySelectorAll('.dr-card').length===134)
      document.querySelector('.dr-detail').getBoundingClientRect()
      enter.push(Math.round(performance.now()-start)); nodes.push(document.querySelectorAll('.dr-gallery *').length)
      const leaving=performance.now()
      if(baseline) document.querySelector('[aria-label="关闭图库"]').click()
      else window.selectPreviewPanel(null)
      await wait(()=>!document.querySelector('.dr-gallery'))
      exit.push(Math.round(performance.now()-leaving))
    }
    const p95=list=>list.sort((a,b)=>a-b)[Math.ceil(list.length*.95)-1]
    return {cycles:enter.length,coldMs:enter[0],warmP95ms:p95(enter.slice(1)),exitP95ms:p95(exit),maxNodes:Math.max(...nodes)}
  },baseline)
  console.log(JSON.stringify({...metrics,requests:requests.length,errors}))
  assert.deepEqual(errors,[])
  if(!baseline) {
    assert.equal(requests.length,1)
    assert.ok(metrics.maxNodes<1200)
    await page.locator('aside button').click()
    await page.locator('.dr-hero').waitFor()
    assert.equal(await page.getByLabel('关闭图库').count(),0)
    await page.keyboard.press('Escape');await page.locator('.dr-hero').waitFor()
    await page.screenshot({path:'.preview/translucent.png',animations:'disabled'})
    await page.setViewportSize({width:390,height:900})
    await page.screenshot({path:'.preview/translucent-mobile.png',animations:'disabled'})
    // Hold the first request open to verify placeholders, cancellation and re-entry.
    await page.setViewportSize({width:1440,height:900})
    await page.goto(url+'/?workspace='+encodeURIComponent(dir))
    await page.evaluate(()=>{
      window.abortedReads=0
      const request=window.fetch
      window.fetch=(input, options)=>{
        if(!String(input).includes('/api/gallery') || window.abortedReads) return request(input,options)
        return new Promise((_,reject)=>options.signal.addEventListener('abort',()=>{
          window.abortedReads++;reject(options.signal.reason)
        },{once:true}))
      }
    })
    await page.locator('aside button').click()
    await page.locator('.dr-placeholder-detail').waitFor()
    assert.equal(await page.locator('.dr-placeholder-grid i').count(),6)
    await page.screenshot({path:'.preview/loading.png',animations:'disabled'})
    await page.evaluate(()=>window.selectPreviewPanel(null))
    await page.waitForFunction(()=>window.abortedReads===1)
    await page.locator('aside button').click()
    await page.locator('.dr-hero').waitFor()
    assert.equal(await page.locator('.dr-skeleton').count(),0)
    assert.equal(await page.locator('.dr-card').count(),134)
    assert.deepEqual(errors,[])
    console.log('PASS pending read canceled on exit, placeholders and subsequent open')
  }
} finally {await browser.close();server.close()}
