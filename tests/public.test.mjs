import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {registerPlugin} from '../src/host/plugin.js'
import {DesignReferenceStore} from '../src/core/index.js'

for (const [language,phrase,query,tag] of [
  ['en-US','design','dark tech dashboard','dark'],['zh_CN.UTF-8','设计','深色科技感仪表盘','暗色'],
  ['zh-Hant-HK','設計','深色科技感儀表板','深色'],['ja-JP','デザイン','ダーク系のテックダッシュボード','ダーク']
]) test('localized host registrations '+language,async()=>{
  const store=new DesignReferenceStore({packageIndexPath:'data/index.json',dataDir:'.preview/unused'})
  await store.init()
  const tools=new Map();let skill
  const ctx={skills:{register(s){skill=s}},tools:{register(t){tools.set(t.name,t)}},effect(){}}
  await registerPlugin(ctx,{store,packageRoot:process.cwd(),language})
  assert.equal(tools.size,3)
  assert.ok(skill.description.toLowerCase().includes(phrase))
  assert.ok(skill.content.toLowerCase().includes(phrase))
  assert.ok(skill.content.includes('design_reference_preference'))
  const found=await tools.get('design_reference_search').execute({query})
  assert.equal(found.items[0]?.slug,'linear.app')
  assert.ok(found.items[0].tags.some(t=>t.toLowerCase().includes(tag)))
  const raw=await tools.get('design_reference_read').execute({slug:'linear.app'})
  assert.equal(raw.cacheStatus,'miss')
  assert.ok(raw.sections.find(s=>s.id==='colors'))
})

test('source package is linked to its public repository and includes no raw copies',async()=>{
  const pkg=JSON.parse(await readFile('package.json','utf8'))
  assert.ok(pkg.repository.url.endsWith('dsh-design-reference.git'))
  const {entries}=JSON.parse(await readFile('data/index.json','utf8'))
  for (const row of entries) {
    assert.ok(row.sourceUrl.includes(row.path))
    assert.ok(!('raw' in row || 'text' in row || 'content' in row))
    if(row.license.reviewRequired) assert.equal(row.license.cacheAllowed,false)
  }
})
