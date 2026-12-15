import {chromium} from 'playwright-core'
import {cp,mkdir,mkdtemp} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {preview} from './preview.mjs'

// Optional integration test. The input is a local, populated document cache.
assert(process.argv[2],'Pass a cache directory containing linear.app')
await mkdir('.preview',{recursive:true})
const data=await mkdtemp(resolve('.preview/layout-'))
await cp(resolve(process.argv[2]),resolve(data,'cache'),{recursive:true})
const {server,url}=await preview(data)
const browser=await chromium.launch({channel:'chrome',headless:true})
try {
  const items=(await (await fetch(url+'/design-reference/api/gallery?q=&limit=200')).json()).value.items
  const hit=items.findIndex(x=>x.slug==='linear.app'), miss=items.findIndex(x=>x.license?.reviewRequired && x.slug!=='linear.app')
  assert(hit>=0 && miss>=0)
  const read=async i=>(await (await fetch(url+'/design-reference/api/read',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({slug:items[i].slug,fetch:false,limit:1,offset:0})})).json()).value
  assert.equal((await read(hit)).available,true);assert.equal((await read(miss)).available,false)
  const page=await browser.newPage({locale:'zh-CN'})
  page.setDefaultTimeout(4000)
  const errors=[];page.on('pageerror',e=>errors.push(e.message))
  let probeCount=0
  page.on('request',r=>{if(r.url().endsWith('/read')){if(r.postDataJSON().fetch)errors.push('unexpected fetch');else probeCount++}})
  await page.goto(url+'/?integrations');await page.locator('.dr-trigger').click()
  await page.locator('.dr-choice [role=option]').first().waitFor()
  assert.equal(await page.locator('.dr-choice .dr-cache').filter({hasText:'—'}).count(),0)
  const rail=page.locator('.dr-dock input[type=range]')
  const select=async i=>{
    await rail.evaluate((el,value)=>{
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,String(value))
      el.dispatchEvent(new Event('input',{bubbles:true}))
    },i+1)
    const row=page.locator('.dr-choice [aria-selected=true]')
    await page.getByText('/design '+items[i].slug,{exact:true}).waitFor()
    assert.equal(await row.getAttribute('data-slug'),items[i].slug)
    assert.equal(await page.locator('.dr-dock select option').count(),items[i].sections.length+1)
    assert.equal(await page.locator('.dr-dock a').getAttribute('href'),items[i].sourceUrl)
    return row
  }
  const measure=()=>page.locator('.dr-dock').evaluate(box=>Object.fromEntries(['input[type=search]','.dr-choice','input[type=range]','.dr-seek button:last-child','select','.dr-primary'].map(key=>{
    const {x,y,width,height}=box.querySelector(key).getBoundingClientRect();return [key,[x,y,width,height]]
  })))
  for(const width of [1080,390]){
    await page.setViewportSize({width,height:width===390?640:800})
    await page.evaluate(()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done()))))
    await select(miss);const start=await measure();await select(hit);const end=await measure()
    console.log({width,miss:items[miss].slug,hit:items[hit].slug,sliderY:[start['input[type=range]'][1],end['input[type=range]'][1]]})
    assert.deepEqual(end,start)
    for(let n=0;n<40;n++){
      const i=n%2?hit:miss
      const row=await select(i)
      await row.getByText(i===hit?'已缓存':'未缓存',{exact:true}).waitFor()
      assert.deepEqual(await measure(),start)
      assert.equal(await page.locator('.dr-dock summary').count(),0)
      if(n===1 || n===2){
        await page.getByRole('button',{name:'仅读取缓存'}).click()
        if(i===hit)await page.locator('.dr-dock pre').waitFor()
        else await page.getByText('尚未缓存',{exact:true}).waitFor()
        const after=await measure()
        console.log('after read',n,after['input[type=range]'],await page.locator('.dr-dock').evaluate(box=>[box.offsetHeight,box.querySelector('.dr-scroll').scrollTop,box.querySelector('.dr-scroll').scrollHeight]))
        assert.deepEqual(after,start)
      }
      assert.equal(await page.locator('.dr-choice .dr-cache').filter({hasText:'—'}).count(),0)
      if(n===39){
        assert.equal(await page.locator('.dr-choice [data-cached]').count(),3)
        const rows=await page.locator('.dr-choice [role=option]').evaluateAll(els=>els.map(el=>[el.dataset.slug,el.querySelector('.dr-cache').textContent,el.querySelector('.dr-item-tags').textContent]))
        for(const [slug,status,tags] of rows){
          const idx=items.findIndex(x=>x.slug===slug)
          assert.equal(status,(await read(idx)).available?'已缓存':'未缓存')
          assert.match(tags,/^(亮色|暗色) · /)
        }
        await page.screenshot({path:'.preview/stable-'+width+'.png'})
      }
    }
    const pos=await rail.boundingBox()
    const x=i=>pos.x+8+(pos.width-16)*i/(items.length-1)
    await page.mouse.move(x(hit),pos.y+pos.height/2);await page.mouse.down()
    for(let i=0;i<10;i++){
      await page.mouse.move(x(i%2?hit:miss),pos.y+pos.height/2,{steps:5})
      assert.deepEqual(await measure(),start)
      const actual=Number(await rail.inputValue())-1
      assert.equal(await page.locator('.dr-choice [aria-selected=true]').getAttribute('data-slug'),items[actual].slug)
    }
    await page.mouse.up()
    console.log('PASS 40 transitions, 6 stable controls, matching name, status, source and chapter count',width)
  }
  await page.locator('.dr-tones button[data-tone=dark]').click()
  assert.equal(await page.locator('.dr-choice .dr-cache').filter({hasText:'—'}).count(),0)
  assert.equal(await rail.getAttribute('max'),'31')
  await page.locator('.dr-tones button[data-tone=light]').click()
  assert.equal(await page.locator('.dr-choice .dr-cache').filter({hasText:'—'}).count(),0)
  assert.equal(await rail.getAttribute('max'),'103')
  await page.locator('.dr-tones button[data-tone=all]').click()
  assert.equal(await rail.getAttribute('max'),'134')
  assert.equal(probeCount,4)
  assert.deepEqual(errors,[])
}finally{await browser.close();server.close()}
