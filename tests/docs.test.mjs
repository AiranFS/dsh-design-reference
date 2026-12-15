import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile,access,readdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

test('all language guides link to checked-in files and explain source builds', async()=>{
  const files=['README.md',...(await readdir('docs')).filter(f=>f.startsWith('README.')).map(f=>'docs/'+f)]
  assert.equal(files.length,13)
  const {version}=JSON.parse(await readFile('package.json','utf8'))
  for(const f of files){
    const text=await readFile(f,'utf8')
    for(const token of [version,'pnpm run check','pnpm run preview','pnpm run test:browser','npm pack','VoltAgent/awesome-design-md','/releases/latest']) assert.ok(text.includes(token),f+' '+token)
    for(const [,ref] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https:\/\/|^#/.test(ref)) continue
      const path=resolve(dirname(f),ref.split('#')[0]);await access(path)
    }
  }
})
