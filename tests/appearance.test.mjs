import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { appearance, contrast, groupReferences } from '../src/client/appearance.js'
const {entries}=JSON.parse(await readFile('data/index.json','utf8'))
const entry=name=>entries.find(e=>e.slug===name)

test('browse groups follow the preview scheme once per entry, preserving top hit and within-group order',()=>{
  const both={slug:'mixed',tags:['暗色','浅色']}, unknown={slug:'future',tags:[]}
  const examples=[entry('linear.app'),both,unknown,entry('airbnb')]
  for(const rows of [entries, examples, examples.slice().reverse(), []]){
    for(const scheme of ['light','dark']){
      const groups=groupReferences(rows,scheme)
      const all=groups.flatMap(g=>g.items)
      assert.equal(all.length,rows.length)
      assert.equal(all[0],rows[0])
      assert.equal(new Set(all).size,rows.length)
      for(const g of groups)assert.deepEqual(g.items,rows.filter(x=>appearance(x,'reference',scheme).scheme===g.scheme))
    }
  }
  const groups=groupReferences(examples,'dark')
  assert.deepEqual(groups.map(g=>g.items.map(x=>x.slug)),[['linear.app','future'],['mixed','airbnb']])
})

test('reference mode restyles the full panel with legible surfaces for every entry',()=>{
  for(const row of entries){
    const {vars,scheme}=appearance(row)
    assert.ok(['dark','light'].includes(scheme))
    for (const bg of ['--bg','--panel','--raised','--selected']) {
      for(const fg of ['--text','--muted','--accent']) assert.ok(contrast(vars[bg],vars[fg])>=4.5,[row.slug,bg,fg].join(' '))
    }
    assert.ok(contrast(vars['--brand'],vars['--on-brand'])>=4.5)
  }
  assert.equal(appearance(entry('linear.app')).scheme,'dark')
  assert.equal(appearance(entry('airbnb')).scheme,'light')
  assert.equal(appearance(entry('linear.app')).vars['--brand'],'#5e6ad2')
  assert.equal(appearance(entry('spotify')).vars['--brand'],'#1ed760')
  assert.equal(appearance(entry('airbnb')).vars['--brand'],'#ff385c')
})
test('fixed modes stay stable across selections, values are validated',()=>{
  for(const mode of ['host','light','dark']) assert.deepEqual(appearance(entry('linear.app'),mode),appearance(entry('airbnb'),mode))
  const vars=appearance({tags:[],summary:{colors:['url(bad)','var(--evil)'],radius:['900px'],typography:['url(bad)'],spacing:['800px']}}).vars
  assert.doesNotMatch(JSON.stringify(vars),/bad|evil|900px|800px/)
})
