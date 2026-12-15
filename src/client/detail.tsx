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
  return <span className={compact ? 'dr-strip' : 'dr-swatches'}>
    {colors.slice(0, compact ? 8 : colors.length).map((color, index) => <span key={index} title={color}>
      <i style={{ backgroundColor: color }} />{!compact && <code>{color}</code>}
    </span>)}
  </span>
}

function Sample({entry}: {entry: Entry}) {
  const { t } = useLabels()
  const colors = entry.summary?.colors?.filter(c=>/^#[0-9a-f]{6}$/i.test(c)) || []
  if (!colors.length) return null
  const luminance = (hex: string) => [1,3,5].reduce((y,i,k)=> {
    const v = parseInt(hex.slice(i,i+2),16)/255
    return y+[.2126,.7152,.0722][k]*(v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
  },0)
  const contrastText = (hex: string) => luminance(hex) > .179 ? '#000000' : '#ffffff'
  const ordered = [...colors].sort((a,b)=>luminance(a)-luminance(b))
  const bg = entry.tags?.includes('暗色') ? ordered[0] : ordered.at(-1)!
  const accent = colors.find(c=>Math.abs(luminance(bg)-luminance(c))>.09) || colors[0]
  const rounding = entry.summary?.radius?.find(v=>/^\d{1,2}px$/.test(v) && parseInt(v)>=4)
  return <div className="dr-sample" style={{backgroundColor:bg,color:contrastText(bg),borderRadius:rounding}}>
    <div><small>{t('sample')}　/　Aa 01</small><strong>{t('weekly')}</strong></div>
    <span style={{backgroundColor:accent,color:contrastText(accent),borderRadius:rounding}}>{t('read')} ↗</span>
  </div>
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

export function Detail({ entry, api }: { entry: Entry; api: GalleryApi }) {
  const { t, message, tagLabel, errorLabel } = useLabels()
  const [copy, setCopy] = React.useState<'processing' | 'copied' | 'copyFailed' | ''>('')
  async function copyTokens() {
    setCopy('processing')
    setCopy(await copyDesign(entry) ? 'copied' : 'copyFailed')
  }
  const [section, setSection] = React.useState('')
  const [page, setPage] = React.useState<ReadPage>()
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState('')
  const [online, setOnline] = React.useState(false)
  const link = sourceLink(entry.sourceUrl)
  async function read(fetch: boolean, offset = 0) {
    setBusy(true)
    setError('')
    try {
      const value = await api.read({ slug: entry.slug, fetch, sectionId: section || undefined, offset, limit: pageSize })
      setPage(value)
      setOnline(fetch)
    } catch (err) {
      setError(errorText(err))
    } finally { setBusy(false) }
  }
  return <>
    <header className="dr-row"><h2>{entry.name}</h2>
      {link ? <a href={link} target="_blank" rel="noopener noreferrer">{t('link')} ↗</a> : <span>{t('missing')}</span>}
    </header>
    <p className="dr-muted">{entry.slug}{entry.tags?.length ? ' · ' + entry.tags.map(tagLabel).join(' / ') : ''}</p>
    {!!entry.reasons?.length && <p>{entry.reasons.map(message).join(' · ')}</p>}
    <Sample entry={entry} />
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
    <div className="dr-row"><h3>{t('source')}</h3><span role="status" className="dr-muted">{t(page ? page.cacheStatus : 'unread')}</span></div>
    {entry.license?.reviewRequired && <p>{t('review')}</p>}
    {(entry.license?.repository || entry.license?.document || entry.license?.analyzedBy || entry.license?.copying) && <details>
      <summary>{t('license')}</summary>
      {entry.license.repository && <p>{t('repository')} · {entry.license.repository}</p>}
      {entry.license.document && <p>{t('document')} · {entry.license.document}</p>}
      {entry.license.analyzedBy && <p>{t('analyzedBy')} · {entry.license.analyzedBy}</p>}
      {entry.license.copying && <p>{entry.license.copying}</p>}
    </details>}
    {entry.license?.cacheAllowed === false && <p className="dr-muted">{t('temporary')}</p>}
    <div className="dr-controls">
      <select aria-label={t('section')} disabled={busy} value={section} onChange={event => {
        setSection(event.target.value); setPage(undefined); setError('')
      }}>
        <option value="">{t('full')}</option>
        {entry.sections?.map(item => <option key={item.id} value={item.id}>{item.title}</option>)}
      </select>
      <button disabled={busy} onClick={() => read(false)}>{t('cached')}</button>
      <button disabled={busy} className="dr-primary" onClick={() => read(true)}>{t('fetch')}</button>
    </div>
    {busy && <p role="status">{t('loading')}</p>}
    {error && <p role="alert">{errorLabel(error)}</p>}
    {page?.available && <>
      <div className="dr-row dr-pages">
        <button disabled={busy || page.offset === 0} onClick={() => read(online, Math.max(0, page.offset - pageSize))}>{t('prevPage')}</button>
        <span>{page.total ? page.offset + 1 : 0}–{page.nextOffset ?? page.total} / {page.total}</span>
        <button disabled={busy || page.nextOffset == null} onClick={() => read(online, page.nextOffset!)}>{t('nextPage')}</button>
      </div>
      <pre tabIndex={0}><code>{page.text}</code></pre>
    </>}
  </>
}
