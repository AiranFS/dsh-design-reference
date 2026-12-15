import { appearance } from './appearance.js'
import { Sample, type SampleState } from './sample'
import * as React from 'react'
import { errorText, useLabels } from './language'
import type { Entry, GalleryApi, ReadPage } from './api'

function sourceLink(url?: string) {
  try {
    const source = new URL(url || '')
    if (source.protocol === 'https:' || source.protocol === 'http:') return source.href
  } catch { /* The index can omit the source. */ }
}

export async function copyDesign(entry: Entry, clipboard?: Pick<Clipboard, 'writeText'> | null) {
  try {
    const target = clipboard === undefined ? navigator.clipboard : clipboard
    if (!target) return false
    const { license } = entry
    const includeLicense = license?.document || license?.analyzedBy || license?.copying || license?.reviewRequired
    const data = {
      sourceUrl: sourceLink(entry.sourceUrl) ?? null,
      summary: entry.summary ?? {},
      license: includeLicense ? license : undefined,
    }
    await target.writeText(JSON.stringify(data, null, 2))
    return true
  } catch { return false }
}

export function Palette({ entry, compact = false }: { entry: Entry; compact?: boolean }) {
  const { t } = useLabels()
  const colors = (entry.summary?.colors ?? []).filter(color => /^#(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})$/i.test(color))
  if (!colors.length) return <span className="dr-muted">{t('noColors')}</span>
  if (compact) {
    const strip = colors.slice(0, 8)
    const stops = strip.map((color, i) => color + ' ' + (100*i/strip.length) + '% ' + (100*(i+1)/strip.length) + '%')
    return <span className="dr-strip" title={strip.join(' · ')} style={{background:strip.length === 1 ? strip[0] : 'linear-gradient(90deg,' + stops.join(',') + ')'}} />
  }
  return <span className="dr-swatches">
    {colors.map((color, index) => <span key={index} title={color}>
      <i style={{ backgroundColor: color }} /><code>{color}</code>
    </span>)}
  </span>
}

function Values({values=[]}: {values?:string[]}) {
  const { t } = useLabels()
  if (!values.length) return <>—</>
  return <>{values.slice(0,6).join(' · ')}{values.length>6 && <details>
    <summary>{t('more').replace('{n}', String(values.length-6))}</summary>{values.slice(6).join(' · ')}
  </details>}</>
}
const fields = ['typography', 'spacing', 'radius', 'components'] as const
const pageSize = 3000

export function Detail({ entry, api, expanded, setExpanded, sample }: {
  sample: SampleState
  entry:Entry; api:GalleryApi; expanded:boolean; setExpanded:(value:boolean)=>void
}) {
  const { t, message, tagLabel } = useLabels()
  const [copy, setCopy] = React.useState<'processing' | 'copied' | 'copyFailed' | ''>('')
  async function copyTokens() {
    setCopy('processing')
    setCopy(await copyDesign(entry) ? 'copied' : 'copyFailed')
  }
  const link = sourceLink(entry.sourceUrl)
  const art=React.useMemo(()=>appearance(entry).vars,[entry])
  const shape=entry.tags?.includes('编辑风')?'arch':entry.tags?.includes('极简')?'square':'disc'
  return <>
    <header className="dr-hero" data-design={entry.slug} style={art as React.CSSProperties}>
      <svg viewBox="0 0 320 220" className="dr-art" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
        <g transform="translate(200 110) rotate(-26)">
          {shape==='arch' ? Array.from({length:7},(_,i)=><path key={i}
            d="M-76 146V-44a76 76 0 0 1 152 0v190Z" transform={'translate('+(i*19-62)+' '+(i*10-14)+')'}
            fill={i%2?'var(--alt)':'var(--brand)'} fillOpacity={.88} stroke="var(--bg)" strokeWidth="2"/>) :
           shape==='disc' ? Array.from({length:11},(_,i)=><circle key={i} r={130-i*11} cx={i*6-16} cy={i*3-10}
            fill={i%2?'var(--bg)':'var(--brand)'} stroke="var(--alt)" strokeOpacity={.6}/>) :
           Array.from({length:10},(_,i)=><rect key={i} x={-102+i*10} y={-102+i*6} width={188-i*9} height={188-i*9}
            rx={Math.max(2,parseFloat(art['--round'])*2)} fill={i===0?'var(--brand)':'var(--bg)'}
            fillOpacity={i===0 ? .95 : .24} transform={'rotate('+(i*7)+')'} stroke={i%3?'var(--alt)':'var(--text)'} strokeOpacity={.78} strokeWidth="1.4"/>)}
        </g>
      </svg>
      <div className="dr-hero-copy">
        <small>{entry.slug}　/　{art['--brand']}</small>
        <h2>{entry.name}</h2>
        <div>{entry.tags?.slice(0,3).map(tagLabel).join(' · ')}</div>
        {link ? <a href={link} target="_blank" rel="noopener noreferrer">{t('link')} ↗</a> : <span>{t('missing')}</span>}
      </div>
    </header>
    {!!entry.reasons?.length && <p className="dr-reasons">{entry.reasons.map(message).join(' · ')}</p>}
    <div className="dr-row">
      <h3>{t('palette')}</h3>
      <button type="button" className="dr-copy" disabled={copy === 'processing'} onClick={copyTokens}>{t('copy')}</button>
    </div>
    {copy && <p role={copy === 'copyFailed' ? 'alert' : 'status'}>{t(copy)}</p>}
    <Palette entry={entry} />
    <table aria-label={t('tokens')}><tbody>
      {fields.map(key => <tr key={key}>
        <th scope="row">{t(key)}</th><td><Values values={entry.summary?.[key]} /></td>
      </tr>)}
    </tbody></table>
    <div className="dr-row dr-extras">
      <button className="dr-expand" type="button" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>{t(expanded?'compactDemo':'expandDemo')} <span aria-hidden="true">{expanded?'−':'+'}</span></button>
      {entry.tags && entry.tags.length>3 && <details className="dr-labels"><summary>{t('filter')} · {entry.tags.length}</summary><p>{entry.tags.map(tagLabel).join(' · ')}</p></details>}
    </div>
    {expanded && <Sample entry={entry} state={sample} />}
    <Reader api={api} entry={entry} />
  </>
}

export function Reader({api,entry,compact=false,onRead}:{api:GalleryApi;entry:Entry;compact?:boolean;onRead?:(available:boolean)=>void}) {
  const {t,errorLabel}=useLabels()
  const [section, setSection] = React.useState('')
  const [page, setPage] = React.useState<ReadPage>()
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState('')
  const [online, setOnline] = React.useState(false)
  const controller=React.useRef<AbortController | null>(null)
  React.useEffect(()=>()=>controller.current?.abort(),[])
  async function read(fetch: boolean, offset = 0) {
    const request = new AbortController()
    controller.current?.abort()
    controller.current = request
    setBusy(true)
    setError('')
    try {
      const value = await api.read({ slug: entry.slug, fetch, sectionId: section || undefined, offset, limit: pageSize }, request.signal)
      if (request.signal.aborted) return
      onRead?.(value.available)
      setPage(value)
      setOnline(fetch)
    } catch (err) {
      if (!request.signal.aborted) setError(errorText(err))
    } finally { if (!request.signal.aborted) setBusy(false) }
  }
  return <>
    <div className="dr-row"><h3>{t('source')}</h3>{compact && page?.available ? <button type="button" className="dr-read-jump" onClick={e=>e.currentTarget.closest('.dr-scroll')?.querySelector('pre')?.focus()}>{t('read')} ↓</button> : <span role="status" className="dr-muted">{t(busy?'loading':page ? page.cacheStatus : 'unread')}</span>}</div>
    {!compact && <>
    {(entry.license?.repository || entry.license?.document || entry.license?.analyzedBy || entry.license?.copying) && <details>
      <summary>{t('license')}</summary>
      {entry.license.repository && <p>{t('repository')} · {entry.license.repository}</p>}
      {entry.license.document && <p>{t('document')} · {entry.license.document}</p>}
      {entry.license.analyzedBy && <p>{t('analyzedBy')} · {entry.license.analyzedBy}</p>}
      {entry.license.copying && <p>{entry.license.copying}</p>}
    </details>}
    </>}
    <div className="dr-controls">
      <select aria-label={t('section')} disabled={busy} value={section} onChange={event => {
        setSection(event.target.value); setPage(undefined); setError('')
      }}>
        <option value="">{t('full')}</option>
        {entry.sections?.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
      <button type="button" disabled={busy} onClick={() => read(false)}>{t('cached')}</button>
      <button type="button" disabled={busy} className="dr-primary" onClick={() => read(true)}>{t('fetch')}</button>
    </div>
    <div className={compact?'dr-read-output':undefined}>
    {busy && <p role="status">{t('loading')}</p>}
    {error && <p role="alert">{errorLabel(error)}</p>}
    {page?.available && <>
      <div className="dr-row dr-pages">
        <button type="button" disabled={busy || page.offset === 0} onClick={() => read(online, Math.max(0, page.offset - pageSize))}>{t('prevPage')}</button>
        <span>{page.total ? page.offset + 1 : 0}–{page.nextOffset ?? page.total} / {page.total}</span>
        <button type="button" disabled={busy || page.nextOffset == null} onClick={() => read(online, page.nextOffset!)}>{t('nextPage')}</button>
      </div>
      <pre tabIndex={0}><code>{page.text}</code></pre>
    </>}
    </div>
  </>
}
