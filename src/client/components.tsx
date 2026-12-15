import * as React from 'react'
import { createGalleryApi, type Entry, type GalleryApi, type Status } from './api'
import { Actions } from './actions'
import { Detail, Palette } from './detail'
import { createLanguageStore, errorText, labels, LanguageContext, languages, useLanguage, type LanguageStore } from './language'
import { appearance } from './appearance.js'
import styles from './styles.css'

const service = createGalleryApi()
export interface GalleryProps {
  api?: GalleryApi
  locale?: string
  languageStore?: LanguageStore
  workspace?: string
  onClose?: () => void
  initialStatus?: Status
  initialItems?: Entry[]
  initialQuery?: string
  initialTheme?: 'dark' | 'light'
}

export function DesignReferenceGallery({ api = service, workspace = '', onClose, initialStatus,
  initialItems, initialQuery = '', initialTheme, locale, languageStore }: GalleryProps) {
  const language = React.useMemo(() => languageStore ?? createLanguageStore(locale), [languageStore, locale])
  const lang = useLanguage(language)
  const mode = React.useSyncExternalStore(language.subscribe, language.mode, language.mode)
  const { t, tagLabel, errorLabel } = labels(lang)
  const panel = React.useRef<HTMLElement>(null)
  const detail = React.useRef<HTMLElement>(null)
  const list = React.useRef<HTMLDivElement>(null)
  const titleId = React.useId()
  const [view, setView] = React.useState<string>(initialTheme ?? 'reference')
  const [surface,setSurface] = React.useState('auto')
  const [host,setHost] = React.useState({scheme:'dark',wallpaper:false})
  React.useEffect(()=>{
    const media=window.matchMedia('(prefers-color-scheme: dark)')
    const sync=()=>{
      const body=document.body, scheme=getComputedStyle(document.documentElement).colorScheme
      const dark=body.hasAttribute('data-ds-dark-theme') || scheme==='dark' || (scheme!=='light' && media.matches)
      setHost({scheme:dark?'dark':'light',wallpaper:body.hasAttribute('data-we-wallpaper')})
    }
    const observer=new MutationObserver(sync)
    observer.observe(document.body,{attributes:true,attributeFilter:['data-we-wallpaper','data-ds-dark-theme']})
    observer.observe(document.documentElement,{attributes:true,attributeFilter:['style','class','data-theme']})
    sync(); media.addEventListener('change',sync)
    return ()=>{observer.disconnect();media.removeEventListener('change',sync)}
  },[])
  const [query, setQuery] = React.useState(initialQuery)
  const [tag, setTag] = React.useState('')
  const [path, setPath] = React.useState(workspace)
  const [status, setStatus] = React.useState<Status>(initialStatus ?? {})
  const [items, setItems] = React.useState<Entry[]>(initialItems ?? [])
  const [slug, setSlug] = React.useState('')
  const [revision, refresh] = React.useReducer(n => n + 1, 0)
  const [loading, setLoading] = React.useState(initialItems === undefined)
  const [error, setError] = React.useState('')
  const [statusError, setStatusError] = React.useState('')
  const scope = path.trim()
  const tags = Array.from(new Set(items.flatMap(item => item.tags ?? [])))
  const filtered = tag ? items.filter(item => item.tags?.includes(tag)) : items
  const selected = filtered.find(item => item.slug === slug) || filtered[0]
  const look = React.useMemo(()=>appearance(selected,view,host.scheme),[selected,view,host.scheme])
  const glass = surface==='glass' || (surface==='auto' && host.wallpaper)
  const [expanded,setExpanded]=React.useState(false)
  function step(by:number){
    if(filtered.length<2)return
    const item=filtered[(filtered.indexOf(selected)+by+filtered.length)%filtered.length]
    setSlug(item.slug)
    const grid=list.current
    const card=grid?.querySelectorAll<HTMLElement>('.dr-card')[filtered.indexOf(item)]
    if(grid && card){
      const box=grid.getBoundingClientRect(), row=card.getBoundingClientRect()
      if(row.top<box.top)grid.scrollTop+=row.top-box.top
      else if(row.bottom>box.bottom)grid.scrollTop+=row.bottom-box.bottom
    }
    if(detail.current) detail.current.scrollTop=0
  }

  React.useEffect(() => {
    let active = true
    const timer = setTimeout(async () => {
      try {
        const result = await api.status(scope)
        if (active) { setStatus(result); setStatusError('') }
      } catch (err) { if (active) setStatusError(errorText(err)) }
    }, scope ? 300 : 0)
    return () => { active = false; clearTimeout(timer) }
  }, [scope, api, revision])
  React.useEffect(() => {
    let active = true
    setLoading(true); setError('')
    const timer = setTimeout(async () => {
      try {
        const result = await api.search(query.trim(), scope)
        if (!active) return
        setItems(result.items)
        setTag(current => result.items.some(item => item.tags?.includes(current)) ? current : '')
        if (list.current) list.current.scrollTop = 0
      } catch (err) { if (active) { setError(errorText(err)); setItems([]); setTag('') } }
      finally { if (active) setLoading(false) }
    }, scope ? 300 : query ? 180 : 0)
    return () => { active = false; clearTimeout(timer) }
  }, [query, scope, api, revision])
  const close = () => onClose?.()
  React.useEffect(() => {
    // A busy control can temporarily release focus to the document body.
    const escape = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.key !== 'Escape' || event.isComposing || event.keyCode === 229) return
      const root=panel.current
      if (!root || !root.getClientRects().length || document.querySelector('dialog[open], [aria-modal="true"]')) return
      if (event.target !== document.body && !root.contains(event.target as Node)) return
      event.preventDefault()
      onClose?.()
    }
    document.addEventListener('keydown',escape)
    return () => document.removeEventListener('keydown',escape)
  }, [onClose])
  function choose(item: Entry) {
    setSlug(item.slug)
    if (detail.current) {
      detail.current.scrollTop = 0
      if (detail.current.closest('.dr-gallery')!.clientWidth <= 800) detail.current.scrollIntoView({block:'start'})
      detail.current.focus({preventScroll:true})
    }
  }
  return <LanguageContext.Provider value={lang}>
    <style>{styles}</style>
    <section ref={panel} lang={lang} className="dr-gallery" data-theme={look.scheme} data-appearance={view} data-surface={surface} data-glass={glass?'on':'off'}
      style={look.vars as React.CSSProperties} role="region" aria-labelledby={titleId}>
      <div className="dr-top dr-row">
        <h1 id={titleId}><span className="dr-logo" aria-hidden="true"><i/><i/><i/></span>{t('title')}</h1>
        <div className="dr-controls">
          <select className="dr-language" aria-label={t('language')} value={mode} onChange={event => language.choose(event.target.value)}>
            <option value="auto">{t('auto')}</option>
            {Object.entries(languages).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
          </select>
          <select className="dr-appearance" aria-label={t('appearance')} title={t('appearance')} value={view} onChange={e=>setView(e.target.value)}>
            {(['reference','host','light','dark'] as const).map(k=><option key={k} value={k}>{t(k)}</option>)}
          </select>
          <label className="dr-surface">{t('surface')}<select aria-label={t('surface')} value={surface} onChange={e=>setSurface(e.target.value)}>
            {(['auto','glass','solid'] as const).map(k=><option key={k} value={k}>{t(k)}</option>)}
          </select></label>
          <button aria-label={t('closeGallery')} title={t('closeGallery') + ' (Esc)'} onClick={close}>{t('close')}</button>
        </div>
      </div>
      <Actions api={api} status={status} selected={selected} workspace={path} onWorkspace={value => {
        setPath(value); setStatus(current => ({...current, preference: null}))
      }} refresh={refresh} />
      {statusError && <p role="alert">{errorLabel(statusError)}</p>}
      <div className="dr-body">
        <section className="dr-browser" aria-label={t('gallery')}>
          <div className="dr-search dr-controls">
            <input type="search" autoFocus aria-label={t('search')} placeholder={t('searchHint')} value={query}
              onChange={event => { setQuery(event.target.value); setTag(''); setSlug('') }} />
            <select aria-label={t('filter')} value={tag} onChange={event => { setTag(event.target.value); setSlug('') }}>
              <option value="">{t('all')}</option>{tags.map(item => <option key={item} value={item}>{tagLabel(item)}</option>)}
            </select>
          </div>
          <div className="dr-count dr-muted" role="status">{loading ? t('searching') :
            t(status.total == null ? 'count' : 'total').replace('{n}', String(filtered.length)).replace('{total}', String(status.total))}</div>
          <div ref={list} className="dr-grid" aria-busy={loading}>
            {error && <div role="alert">{errorLabel(error)} <button onClick={refresh}>{t('retry')}</button></div>}
            {!loading && !error && !filtered.length && <p>{t('empty')}</p>}
            {filtered.map(item => <button key={item.slug} className="dr-card" aria-pressed={selected?.slug === item.slug}
              onClick={() => choose(item)}>
              <Palette entry={item} compact />
              <strong>{item.name}</strong>
              <span className="dr-muted">{item.tags?.slice(0, 3).map(tagLabel).join(' · ') || item.slug}</span>
            </button>)}
          </div>
        </section>
        <section className="dr-detail" tabIndex={-1} ref={detail} aria-label={t('detail')}>
          {selected ? <Detail key={JSON.stringify([status.indexId, selected.slug])} api={api} entry={selected} step={step} canStep={filtered.length>1} expanded={expanded} setExpanded={setExpanded} /> : <p className="dr-muted">{t('select')}</p>}
        </section>
      </div>
    </section>
  </LanguageContext.Provider>
}
