export interface Entry {
  slug: string
  name: string
  tags?: string[]
  reasons?: string[]
  sourceUrl?: string
  summary?: Partial<Record<'colors' | 'typography' | 'spacing' | 'radius' | 'components', string[]>>
  sections?: { id: string; title: string }[]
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
  async function call<T>(route: string, body?: object): Promise<T> {
    const response = await request('/design-reference/api/' + route, body === undefined
      ? { method: 'GET', cache: 'no-store' }
      : { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    const data = await response.json().catch(() => null)
    if (!response.ok || data?.ok !== true || !('value' in data)) {
      const reason = typeof data?.error === 'string' ? data.error : data?.error?.message
      throw new Error(reason || 'HTTP ' + response.status)
    }
    return data.value
  }
  const scope = (workspace?: string) => workspace ? { workspace } : {}
  return {
    status: (workspace?: string) => call<Status>('status' + (workspace ? '?' + new URLSearchParams({ workspace }) : '')),
    search: (q: string, workspace?: string) => call<{ items: Entry[] }>('search?' + new URLSearchParams({ q, limit: '200', ...scope(workspace) })),
    read: (args: { slug: string; fetch: boolean; sectionId?: string; offset: number; limit: number }) => call<ReadPage>('read', args),
    preference: (args: { workspace: string } & ({action: 'set'; slug: string} | {action: 'clear'})) => call<Preference>('preference', args),
    update: (args: { action: 'check'; commit?: string } | { action: 'apply'; commit: string } | { action: 'rollback'; indexId: string }) => call<Update>('update', args),
  }
}
export type GalleryApi = ReturnType<typeof createGalleryApi>
