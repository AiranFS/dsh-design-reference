import { readFile, mkdtemp, readdir, rm } from 'node:fs/promises'
import { resolve,join } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { parse } from 'yaml'
const root=resolve(process.argv[2] || '.')
const text=file=>readFile(join(root,file),'utf8')
const manifest=JSON.parse(await text('package.json'))
const patch=parse(await text(manifest.dsh.bundle.patch))
assert.equal(patch[0].insert[0].name,manifest.name)
assert.equal(JSON.parse(await text('dsh.plugin.json')).version,manifest.version)
assert.equal(Object.keys(manifest.dependencies||{}).length,0)
assert.ok((await text(manifest.exports['./client'])).includes('window.__ModuleLoader__.load'))
const index=JSON.parse(await text('data/index.json'))
assert.equal(index.entries.length,134)
assert.equal(index.entries.reduce((n,x)=>n+x.size,0),4075316)
assert.equal(index.entries.filter(x=>x.readmePath).length,83)
assert.equal(index.entries.filter(x=>x.license.reviewRequired).length,50)
assert.ok(index.entries.every(x=>!x.missing.length && x.summary.spacing.every(s=>parseFloat(s)<500 || !s.endsWith('px'))))
const tools=new Map(),skills=[],routes=[]
const plugin=await import(pathToFileURL(join(root,manifest.main)))
const dataDir=await mkdtemp(join(tmpdir(),'design-check-'))
try {
  await plugin.apply({tools:{register(tool){tools.set(tool.name,tool)}},skills:{register(s){skills.push(s)}},webServer:{register(r){routes.push(r);return ()=>{}}},effect:f=>f()},{dataDir})
  assert.equal(skills.length,1);assert.equal(routes.length,1);assert.equal(tools.size,3)
  const exec={agent:{session:{header:{cwd:root}}},signal:AbortSignal.timeout(10000)}
  async function call(name,args){
    const tool=tools.get('design_reference_'+name)
    const value=await tool.execute(args,exec)
    assert.deepEqual(JSON.parse(JSON.stringify(value)),value)
    assert.ok(tool.output.render(args,value)[0].text)
    return value
  }
  for (const [query,slug] of [['深色科技感仪表盘','linear.app'],['紫色加密货币','kraken'],['Linear','linear.app'],['Figma','figma'],['GitHub','github']]) {
    const found=await call('search',{query});assert.equal(found.items[0].slug,slug);assert.ok(found.items.length<=3)
  }
  for(const row of index.entries.filter(x=>x.slug.includes('.'))) assert.equal((await call('read',{slug:row.slug})).cacheStatus,'miss')
  assert.equal((await call('preference',{action:'get'})).preference,null)
  assert.equal((await readdir(dataDir)).length,0)
  console.log('PASS',manifest.name,manifest.version,index.indexId,index.entries.length,'entries',index.entries.reduce((n,x)=>n+x.sections.length,0),'sections; offline queries and zero implicit writes')
} finally {await rm(dataDir,{recursive:true,force:true})}
