import test from 'node:test'
import assert from 'node:assert/strict'
import { designCommand } from '../src/host/command.js'
const row={slug:'linear.app',name:'Linear',aliases:['linear'],sections:[{id:'colors',title:'Colors'}]}
const calls=[]
const store={search:async({query})=>({items:query==='dark'?[row,{...row,slug:'other'}]:[row]}),
  read:async args=>{calls.push(args);return {text:'Sample',available:true,sourceUrl:'https://example.org',nextOffset:3000}}}
const command=designCommand(store,'zh-CN')
const run=rawInput=>command.handler({rawInput})
test('slash command resolves a section, paginates and never fetches ambiguous input',async()=>{
  assert.equal(command.name,'design')
  assert.match((await run('')).text,/design/)
  assert.match((await run('dark')).text,/other/)
  assert.match((await run('Linear --sections')).text,/colors/)
  assert.equal((await run('Linear #unknown')).kind,'error')
  assert.equal(calls.length,0)
  assert.match((await run('Linear #colors')).text,/Sample[\s\S]*linear.app #colors @3000/)
  assert.equal(calls[0].slug,'linear.app');assert.equal(calls[0].sectionId,'colors');assert.equal(calls[0].fetch,true)
  await run('linear.app @3000 --offline');assert.equal(calls[1].offset,3000);assert.equal(calls[1].fetch,false)
})
