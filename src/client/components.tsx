import * as React from 'react'
import { createGalleryApi, type Entry, type GalleryApi, type Status } from './api'
import { Controls, createDisplay, type Display } from './settings'
import { useSampleState } from './sample'
import { Actions } from './actions'
import { Detail, Palette } from './detail'
import { createLanguageStore, errorText, labels, LanguageContext, useLanguage, type LanguageStore } from './language'
import { appearance, groupReferences } from './appearance.js'
import styles from './styles.css'

const service = createGalleryApi()
const useLayout = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect
export interface GalleryProps {
  display?: Display
  api?: GalleryApi
  locale?: string
  languageStore?: LanguageStore
  workspace?: string
  initialStatus?: Status
  initialItems?: Entry[]
  initialQuery?: string
  onOpened?: () => void
  initialTheme?: 'dark' | 'light'
}

export function DesignReferenceGallery({ api = service, display: supplied, workspace = '', initialStatus,
  initialItems, initialQuery = '', initialTheme, locale, languageStore, onOpened }: GalleryProps) {
  React.useEffect(()=>{ onOpened?.() },[onOpened])
  const language = React.useMemo(() => languageStore ?? createLanguageStore(locale), [languageStore, locale])
  const lang = useLanguage(language)
  const display = React.useMemo(()=>supplied ?? createDisplay(initialTheme),[supplied,initialTheme])
  const {view,surface}=React.useSyncExternalStore(display.subscribe,display.get,display.get)
  const { t, tagLabel, errorLabel, toneLabel } = labels(lang)
  const [initial] = React.useState(() => initialQuery || initialItems ? undefined : api.peek(workspace.trim()))
  const detail = React.useRef<HTMLElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const titleId = React.useId()
  const [hostScheme,setHostScheme] = React.useState('dark')
  React.useEffect(()=>{
    const media=window.matchMedia('(prefers-color-scheme: dark)')
    const sync=()=>{
      const body=document.body, scheme=getComputedStyle(document.documentElement).colorScheme
      const dark=body.hasAttribute('data-ds-dark-theme') || scheme==='dark' || (scheme!=='light' && media.matches)
      setHostScheme(dark ? 'dark' : 'light')
    }
    const observer=new MutationObserver(sync)
    observer.observe(document.body,{attributes:true,attributeFilter:['data-ds-dark-theme']})
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['style','class','data-theme']})
    sync(); media.addEventListener('change',sync)
    return ()=>{observer.disconnect();media.removeEventListener('change',sync)}
  },[])
  const [query, setQuery] = React.useState(initialQuery)
  const [tag, setTag] = React.useState('')
  const [tone, setTone] = React.useState('all')
  const [path, setPath] = React.useState(workspace)
  const prevWorkspace = React.useRef(workspace)
  React.useEffect(() => {
    if (prevWorkspace.current !== workspace) {
      prevWorkspace.current = workspace
      setPath(workspace)
      setStatus(current => ({...current, preference: null}))
    }
  }, [workspace])
  const [status, setStatus] = React.useState<Status>(initialStatus ?? initial?.status ?? {})
  const [items, setItems] = React.useState<Entry[]>(initialItems ?? initial?.items ?? [])
  const [slug, setSlug] = React.useState('')
  const [revision, refresh] = React.useReducer(n => n + 1, 0)
  const [loading, setLoading] = React.useState(initialItems === undefined && !initial)
  const [error, setError] = React.useState('')
  const [animate, setAnimate] = React.useState(false)
  const scope = path.trim()
  const tags = Array.from(new Set(items.flatMap(item => item.tags ?? [])))
    .filter(value => value !== '浅色' && value !== '暗色')
  const groups: { scheme: string; items: Entry[] }[] = React.useMemo(() => {
    const matches = tag ? items.filter(item => item.tags?.includes(tag)) : items
    return groupReferences(matches, hostScheme)
  }, [items, tag, hostScheme])
  const visible = tone === 'all' ? groups : groups.filter(group => group.scheme === tone)
  const filtered = visible.flatMap(group => group.items)
  const selected = filtered.find(item => item.slug === slug) || filtered[0]
  function filterByTone(value: string) {
    setAnimate(true)
    setTone(value)
    // Keep the open reference when widening the list or choosing its own group.
    setSlug(selected?.slug ?? '')
  }
  const look = React.useMemo(()=>appearance(selected,view,hostScheme),[selected,view,hostScheme])
  const glass = surface === 'glass'
  const sample = useSampleState()
  const [expanded,setExpanded]=React.useState(false)
  useLayout(() => {
    const grid=list.current
    const card=grid?.querySelector<HTMLElement>('.dr-card[aria-pressed=true]')
    if(grid && card){
      const box=grid.getBoundingClientRect(), row=card.getBoundingClientRect()
      if(row.top<box.top)grid.scrollTop+=row.top-box.top
      else if(row.bottom>box.bottom)grid.scrollTop+=row.bottom-box.bottom
    }
  }, [selected?.slug, tone, tag, items])
  useLayout(() => {
    if (detail.current && !expanded) detail.current.scrollTop = 0
  }, [selected?.slug])

  React.useEffect(() => {
    const q = query.trim()
    const cached = !q && !revision ? api.peek(scope) : undefined
    const controller = new AbortController()
    const {signal} = controller
    setError('')
    async function load() {
      try {
        const result = cached ?? await api.gallery(q, scope, signal)
        if (signal.aborted) return
        setStatus(result.status)
        setItems(result.items)
        setTag(current => result.items.some(item => item.tags?.includes(current)) ? current : '')
        if (list.current) list.current.scrollTop = 0
      } catch (err) {
        if (signal.aborted) return
        setError(errorText(err)); setItems([]); setTag('')
      } finally { if (!signal.aborted) setLoading(false) }
    }
    // Debounce typing, never a known workspace on mount.
    const delay = scope !== workspace.trim() && !revision ? 250 : q ? 160 : 0
    if (!cached) setLoading(true)
    const timer = delay && !cached ? setTimeout(load, delay) : undefined
    if (timer === undefined) void load()
    return () => { clearTimeout(timer); controller.abort() }
  }, [query, scope, workspace, api, revision])
  function browse(e: React.KeyboardEvent<HTMLButtonElement>,item: Entry){
    if(e.altKey || e.ctrlKey || e.metaKey || e.nativeEvent.isComposing)return
    const index=filtered.indexOf(item)
    const next=({ArrowUp:index-1,ArrowDown:index+1,Home:0,End:filtered.length-1,PageUp:index-8,PageDown:index+8} as Record<string,number>)[e.key]
    if(typeof next!=='number')return
    e.preventDefault()
    const target=Math.max(0,Math.min(next,filtered.length-1))
    setSlug(filtered[target].slug)
    list.current?.querySelectorAll<HTMLButtonElement>('.dr-card')[target]?.focus({preventScroll:true})
  }
  function choose(item: Entry) {
    setAnimate(true)
    setSlug(item.slug)
    if (detail.current) {
      if (!expanded) detail.current.scrollTop = 0
      if (detail.current.closest('.dr-gallery')!.clientWidth <= 800) {
        detail.current.scrollIntoView({block:'start'})
        detail.current.focus({preventScroll:true})
      }
    }
  }
  return <LanguageContext.Provider value={lang}>
    <style>{styles}</style>
    <section data-animate={animate ? 'on' : 'off'} lang={lang} className="dr-gallery" data-theme={look.scheme} data-appearance={view} data-surface={surface} data-glass={glass?'on':'off'}
      style={look.vars as React.CSSProperties} role="region" aria-labelledby={titleId}>
      <div className="dr-top dr-row">
        <h1 id={titleId}><span className="dr-logo" aria-hidden="true"><i/><i/><i/></span>{t('title')}</h1>
        <Controls languageStore={language} display={display} animate={()=>setAnimate(true)} />
      </div>
      <div className="dr-body">
        <section className="dr-browser" aria-label={t('gallery')}>
          <div className="dr-search dr-controls">
            <input type="search" aria-label={t('search')} placeholder={t('searchHint')} value={query}
              onChange={event => { setQuery(event.target.value); setTag(''); setSlug('') }} />
            <select aria-label={t('filter')} value={tag} onChange={event => { setTag(event.target.value); setSlug('') }}>
              <option value="">{t('all')}</option>{tags.map(item => <option key={item} value={item}>{tagLabel(item)}</option>)}
            </select>
          </div>
          <div className="dr-filters dr-row">
            <div className="dr-tones" role="group" aria-label={t('gallery')}>
              {['all', 'light', 'dark'].map(key => {
                const count = groups.reduce((n, g) => n + (key === 'all' || g.scheme === key ? g.items.length : 0), 0)
                return <button key={key} type="button" data-tone={key} aria-pressed={tone === key}
                  onClick={() => filterByTone(key)}>
                  {toneLabel(key)} <span>{count}</span>
                </button>
              })}
            </div>
            <div className="dr-count dr-muted" role="status" data-redundant={!loading && filtered.length === status.total}>{loading ? t('searching') :
              t(status.total == null ? 'count' : 'total').replace('{n}', String(filtered.length)).replace('{total}', String(status.total))}</div>
          </div>
          <div ref={list} className="dr-grid" aria-busy={loading}>
            {error && <div role="alert">{errorLabel(error)} <button onClick={refresh}>{t('retry')}</button></div>}
            {loading && !items.length && <div className="dr-skeleton dr-placeholder-grid" aria-hidden="true">
              {Array.from({length:6}, (_,i) => <i key={i} />)}
            </div>}
            {!loading && !error && !filtered.length && <p>{t('empty')}</p>}
            {visible.map(group => <React.Fragment key={group.scheme}>
              {visible.length > 1 && <h3 className="dr-group-title">{toneLabel(group.scheme)} <span>{group.items.length}</span></h3>}
              {group.items.map(item => <button key={item.slug} className="dr-card" data-scheme={group.scheme}
                type="button" tabIndex={selected?.slug===item.slug?0:-1} onKeyDown={e=>browse(e,item)}
                aria-pressed={selected?.slug === item.slug} onClick={() => choose(item)}>
                <Palette entry={item} compact />
                <strong>{item.name}</strong>
                <span className="dr-muted">{item.tags?.filter(value => value !== '浅色' && value !== '暗色')
                  .slice(0, 3).map(tagLabel).join(' · ') || item.slug}</span>
              </button>)}
            </React.Fragment>)}
          </div>
        </section>
        <section className="dr-detail" tabIndex={-1} ref={detail} aria-label={t('detail')}>
          {selected ? <Detail sample={sample} key={JSON.stringify([status.indexId, selected.slug])} api={api} entry={selected} expanded={expanded} setExpanded={setExpanded} /> : loading ?
            <div className="dr-skeleton dr-placeholder-detail" aria-hidden="true"><i/><i/><i/></div> :
            <p className="dr-muted">{t('select')}</p>}
        </section>
      </div>
      <Actions api={api} status={status} selected={selected} workspace={path} onWorkspace={value => {
        setPath(value); setStatus(current => ({...current, preference: null}))
      }} refresh={refresh} />
    </section>
  </LanguageContext.Provider>
}
