export interface Entry {
  slug: string
  name: string
  tags?: string[]
  reasons?: string[]
  sourceUrl?: string
  summary?: Partial<Record<'colors' | 'typography' | 'spacing' | 'radius' | 'components', string[]>>
  sections?: { id: string; title: string }[]
  cached?: boolean
  license?: { repository?: string; document?: string; analyzedBy?: string; copying?: string; reviewRequired?: boolean; cacheAllowed?: boolean }
}
export type Preference = { slug: string; name?: string } | null
export interface Status {
  indexId?: string
  commit?: string
  total?: number
  preference?: Preference
  versions?: { indexId: string; commit?: string; generatedAt?: string }[]
  warnings?: string[]
}
export interface ReadPage {
  text?: string
  available: boolean
  cacheStatus: 'hit' | 'miss' | 'fetched' | 'memory'
  offset: number
  total: number
  nextOffset: number | null
}
export interface Update extends Status {
  changed?: boolean
  added?: string[]
  modified?: string[]
  removed?: string[]
  licenseChanged?: string[]
}
export function createGalleryApi(request: typeof fetch = (...args) => fetch(...args)) {
  type Snapshot = {items: Entry[]; status: Status}
  // One in-memory entry only. Never persist workspace paths or typed queries.
  let cached: { workspace: string; value: Snapshot; until: number } | undefined
  let generation = 0
  async function call<T>(route: string, body?: object, signal?: AbortSignal): Promise<T> {
    const response = await request('/design-reference/api/' + route, body === undefined
      ? { method: 'GET', cache: 'no-store', signal }
      : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), signal })
    const data = await response.json().catch(() => null)
    if (!response.ok || data?.ok !== true || !('value' in data)) {
      const reason = typeof data?.error === 'string' ? data.error : data?.error?.message
      throw new Error(reason || 'HTTP ' + response.status)
    }
    if (route === 'preference' || route === 'update') { cached = undefined; generation++ }
    else if (route === 'read' && body && 'slug' in body && data.value?.available === true && cached) {
      const target = (body as { slug?: string }).slug
      cached = {
        ...cached,
        value: {
          ...cached.value,
          items: cached.value.items.map(item => item.slug === target ? { ...item, cached: true } : item)
        }
      }
    }
    return data.value
  }
  const scope = (workspace?: string) => workspace ? { workspace } : {}
  return {
    peek: (workspace: string) => cached?.workspace === workspace && cached.until > Date.now() ? cached.value : undefined,
    async gallery(q: string, workspace: string, signal: AbortSignal) {
      const token = generation
      const params = new URLSearchParams({ q, limit: '200', ...scope(workspace) })
      const value = await call<Snapshot>('gallery?' + params, undefined, signal)
      signal.throwIfAborted()
      if (!q && token === generation) cached = { workspace, value, until: Date.now() + 30000 }
      return value
    },
    status: (workspace?: string) => call<Status>('status' + (workspace ? '?' + new URLSearchParams({ workspace }) : '')),
    search: (q: string, workspace?: string) => call<{ items: Entry[] }>('search?' + new URLSearchParams({ q, limit: '200', ...scope(workspace) })),
    read: (args: { slug: string; fetch: boolean; sectionId?: string; offset: number; limit: number }, signal?: AbortSignal) => call<ReadPage>('read', args, signal),
    preference: (args: { workspace: string } & ({action: 'set'; slug: string} | {action: 'clear'})) => call<Preference>('preference', args),
    update: (args: { action: 'check'; commit?: string } | { action: 'apply'; commit: string } | { action: 'rollback'; indexId: string }) => call<Update>('update', args),
  }
}
export type GalleryApi = ReturnType<typeof createGalleryApi>
