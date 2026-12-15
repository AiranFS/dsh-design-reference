import test from 'node:test'
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {resolveLocale,translateTag,translateMessage} from '../src/i18n.js'
import {searchIndex} from '../src/core/search.js'
import {registerPlugin} from '../src/host/plugin.js'
const index=JSON.parse(await readFile('data/index.json','utf8'))
const languages=['en','zh-CN','zh-TW','ja','de','fr','es','pt-BR','ko','ru','it','id']
const load=async lang=>JSON.parse(await readFile('src/locales/'+lang+'.json','utf8'))
test('automatic language resolution handles regional variants',()=>{
  for(const [hint,lang] of [['de_AT.UTF-8','de'],['fr-CA','fr'],['es-MX','es'],['pt-PT','pt-BR'],['ko_KR','ko'],['ru-RU','ru'],['it-CH','it'],['id-ID','id'],['zh-Hant','zh-TW'],['sv-SE','en']])assert.equal(resolveLocale(hint),lang)
})
for(const lang of languages)test('translation coverage, skill, and local search · '+lang,async()=>{
  const ref=await load('en'),pack=await load(lang)
  for(const group of ['ui','tags','host','messages']){
    assert.deepEqual(Object.keys(pack[group]).sort(),Object.keys(ref[group]).sort(),group)
    for(const [key,source] of Object.entries(ref[group])){
      const target=pack[group][key]
      assert.ok(target.trim(),key)
      const tokens=s=>(s.match(/[{]\w+[}]/g)||[]).sort()
      assert.deepEqual(tokens(target),tokens(source),key)
    }
  }
  for(const tag of new Set(index.entries.flatMap(row=>row.tags))){
    const query=translateTag(tag,lang)
    assert.equal(query,pack.tags[tag]);assert.ok(searchIndex(index,{query}).items.some(x=>x.tags.includes(tag)),query)
  }
  assert.equal(translateMessage('章节不存在',lang),pack.messages['章节不存在'])
  let skill;const tools=[]
  await registerPlugin({skills:{register:s=>{skill=s}},tools:{register:t=>tools.push(t)},effect(){}},{store:{},packageRoot:process.cwd(),language:lang})
  assert.equal(tools[0].description,pack.host[0]);assert.equal(tools.length,3)
  for(const t of tools)assert.ok(skill.content.includes(t.name))
})
