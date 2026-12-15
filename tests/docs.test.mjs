import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile,access,readdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

test('all language guides link to checked-in files and explain source builds', async()=>{
  const files=['README.md',...(await readdir('docs')).filter(f=>f.startsWith('README.')).map(f=>'docs/'+f)]
  assert.equal(files.length,13)
  const cover=await readFile('docs/cover.png')
  assert.equal(cover.subarray(1,4).toString(),'PNG')
  assert.ok(cover.readUInt32BE(16)>=1600 && cover.readUInt32BE(20)>=640)
  for(const f of files){
    const text=await readFile(f,'utf8')
    for(const token of ['dsh plugin --profile desktop add ./dsh-design-reference.tgz','pnpm run check','pnpm run preview','pnpm run test:browser','npm pack','VoltAgent/awesome-design-md','/releases/latest']) assert.ok(text.includes(token),f+' '+token)
    assert.doesNotMatch(text,/\bv?\d+\.\d+\.\d+\b/,f)
    assert.equal((text.match(/<h1 align="center">/g)||[]).length,1,f)
    assert.ok(text.includes('actions/workflows/check.yml/badge.svg') && text.includes('img.shields.io/github/v/release/'),f)
    const [intro,...sections]=text.split(/^## /m)
    assert.equal((intro.match(/cover\.png/g)||[]).length,1,f)
    assert.ok(!intro.includes('gallery.png') && sections.length>=5,f)
    assert.doesNotMatch(text,/^\|.*!\[/m,f)
    assert.equal((text.match(/!\[[^\]]*\]\((?:docs\/)?gallery\.png\)/g)||[]).length,1,f)
    const anchors=sections.map(s=>'#'+s.split('\n')[0].trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N} _-]/gu,'').replaceAll(' ','-'))
    for (const [,target] of intro.matchAll(/href="(#[^"]+)"/g)) assert.ok(anchors.includes(target),f+' '+target)
    for(const [,ref] of text.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (/^https:\/\/|^#/.test(ref)) continue
      await access(resolve(dirname(f),ref.split('#')[0]))
    }
    for(const [,ref] of text.matchAll(/\]\(([^)]+)\)/g)) {
      if (/^https:\/\/|^#/.test(ref)) continue
      const path=resolve(dirname(f),ref.split('#')[0]);await access(path)
    }
  }
})
