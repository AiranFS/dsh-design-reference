import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile,access,readdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

function introHasReleaseAndNpm(text) {
  const header=text.split(/^## /m)[0]
  const release=header.includes('img.shields.io/github/v/release/AiranFS/dsh-design-reference')
  const npm=header.includes('img.shields.io/npm/v/dsh-design-reference?')
  return release && npm && header.includes('https://www.npmjs.com/package/dsh-design-reference') && !header.includes('npm-unpublished')
}

test('all language guides link to checked-in files and explain source builds', async()=>{
  const files=['README.md',...(await readdir('docs')).filter(f=>f.startsWith('README.')).map(f=>'docs/'+f)]
  assert.equal(files.length,13)
  const cover=await readFile('docs/cover.png')
  assert.equal(cover.subarray(1,4).toString(),'PNG')
  assert.ok(cover.readUInt32BE(16)>=1600 && cover.readUInt32BE(20)>=640)
  for(const f of files){
    const text=await readFile(f,'utf8')
    for(const token of ['dsh plugin --profile desktop add ./dsh-design-reference.tgz','pnpm run check','pnpm run preview','pnpm run test:browser','npm pack','VoltAgent/awesome-design-md','/releases/latest','/design linear.app --sections','composer.png']) assert.ok(text.includes(token),f+' '+token)
    assert.doesNotMatch(text,/\bv?\d+\.\d+\.\d+\b/,f)
    assert.equal((text.match(/<h1 align="center">/g)||[]).length,1,f)
    assert.ok(introHasReleaseAndNpm(text),f+' needs release and npm badges')
    assert.doesNotMatch(text,/alt="Check plugin"|actions\/workflows\/check[.]yml\/badge[.]svg/i,f)
    const [intro,...sections]=text.split(/^## /m)
    assert.equal((intro.match(/cover\.png/g)||[]).length,1,f)
    assert.ok(!intro.includes('gallery.png') && sections.length>=5,f)
    assert.doesNotMatch(text,/^\|.*!\[/m,f)
    assert.doesNotMatch(text,/左右箭头|left\/right arrows/i,f)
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

test('every quick start points to one copyable Agent prompt and the same installation guide', async()=>{
  const files=['README.md',...(await readdir('docs')).filter(f=>f.startsWith('README.')).map(f=>'docs/'+f)]
  const prompts=new Set()
  for(const f of files){
    const text=await readFile(f,'utf8')
    const [,overview,quick,gallery]=text.split(/^## /m)
    assert.ok(overview.includes('[DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness)'),f)
    assert.doesNotMatch(gallery,/wallpaper[ -]engine|dsh-plugin-wallpaper/i,f)
    assert.doesNotMatch(quick,/\]\((?:docs\/)?agent-install[.]md\)/,f)
    assert.ok(quick.includes('dsh plugin --profile desktop add dsh-design-reference'),f)
    assert.equal(quick.split('agent-install.md').length,2,f+' should reference the guide only in the prompt')
    const prompt=quick.match(/~~~text\n([^\n]+)\n~~~/)?.[1]
    assert.ok(prompt?.startsWith('Install ') && prompt.includes('https://raw.githubusercontent.com/AiranFS/dsh-design-reference/main/docs/agent-install.md'),f)
    assert.ok(quick.indexOf(prompt)<quick.indexOf('dsh plugin --profile'),f)
    prompts.add(prompt)
  }
  assert.equal(prompts.size,1)
  const guide=await readFile('docs/agent-install.md','utf8')
  for(const phrase of ['/releases/latest','SHA256SUMS.txt','dsh plugin --profile','design_reference_search','linear.app','design_reference_read','design_reference_preference']) assert.ok(guide.includes(phrase),phrase)
  const manifest=JSON.parse(await readFile('package.json','utf8'))
  assert.ok(manifest.files.includes('docs/agent-install.md'))
})
