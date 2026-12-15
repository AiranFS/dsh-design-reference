import test from 'node:test'
import assert from 'node:assert/strict'
import { registerPlugin } from '../src/host/plugin.js'

function makeStore() {
  const calls = []
  return {
    calls,
    async search(args) { calls.push(['search', args]); return { results: [], total: 0 } },
    async read(args) { calls.push(['read', args]); return { slug: args.slug, cacheStatus: 'ready', content: '# Design' } },
    async preference(args) { calls.push(['preference', args]); return { workspace: args.workspace, preference: null } },
    async update(args) { calls.push(['update', args]); return { action: args.action } },
    async status(workspace) { calls.push(['status', workspace]); return { index: { entryCount: 1 } } },
  }
}
function makeContext(store) {
  const tools = new Map()
  const routes = []
  const providers = []
  const ctx = {
    tools: { register(tool) { assert.equal(tools.has(tool.name), false); tools.set(tool.name, tool) } },
    skills: { registerProvider(factory) { providers.push(factory()) } },
    webServer: { register(route) { routes.push(route); return () => {} } },
    get(name) { return name === 'workingDirectory' ? 'E:/project' : undefined },
    effect(fn) { return fn() },
    logger: { warn() {} },
  }
  return { ctx, tools, routes, providers }
}

test('host registers one route, three unique tools and one model-invocable skill', async () => {
  const store = makeStore()
  const { ctx, tools, routes, providers } = makeContext(store)
  await registerPlugin(ctx, { store, packageRoot: process.cwd() })
  assert.equal(routes.length, 1)
  assert.equal(routes[0].path, '/design-reference')
  assert.deepEqual([...tools.keys()].sort(), ['design_reference_preference', 'design_reference_read', 'design_reference_search'])
  assert.equal(providers.length, 1)
  const list = await providers[0].list()
  assert.equal(list[0].name, 'design-reference')
  assert.equal(list[0].invocation.modelInvocable, true)
})

test('tools default to the invocation working directory and preserve explicit arguments', async () => {
  const store = makeStore()
  const { ctx, tools } = makeContext(store)
  await registerPlugin(ctx, { store, packageRoot: process.cwd() })
  await tools.get('design_reference_search').execute({ query: 'Linear', limit: 3 })
  await tools.get('design_reference_read').execute({ slug: 'linear.app', fetch: true, sectionId: 'colors' })
  await tools.get('design_reference_preference').execute({ action: 'set', slug: 'linear.app' })
  assert.equal(store.calls[0][1].workspace, 'E:/project')
  assert.deepEqual(store.calls[1][1], { slug: 'linear.app', fetch: true, sectionId: 'colors' })
  assert.equal(store.calls[2][1].workspace, 'E:/project')
  assert.equal(store.calls[2][1].slug, 'linear.app')
})

test('the execution session determines project identity and schema stays portable', async () => {
  const store = makeStore()
  const {ctx,tools} = makeContext(store)
  await registerPlugin(ctx, { store, packageRoot: process.cwd() })
  for (const tool of tools.values()) {
    assert.doesNotMatch(JSON.stringify(tool.parameters), /"(?:minimum|maximum)":/)
    assert.equal(typeof tool.output.render,'function')
  }
  await tools.get('design_reference_preference').execute({action:'get'}, {agent:{session:{header:{cwd:'C:/active'}}}})
  assert.equal(store.calls[0][1].workspace,'C:/active')
})

test('preference set validates slug before reaching the store', async () => {
  const store = makeStore()
  const { ctx, tools } = makeContext(store)
  await registerPlugin(ctx, { store, packageRoot: process.cwd() })
  await assert.rejects(() => tools.get('design_reference_preference').execute({ action: 'set' }), /slug/)
  assert.equal(store.calls.length, 0)
})
