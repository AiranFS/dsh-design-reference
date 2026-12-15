import * as React from 'react'
import { labels, languages, useLanguage, type LanguageStore } from './language'

const choices = {
  placement:['both','sidebar','composer'],
  view:['reference','host','light','dark'],
  surface:['translucent','auto','glass','solid']
} as const
const key = 'dsh-design-reference.display'
type Field = keyof typeof choices
export function createDisplay(initialTheme?: string) {
  let current = {placement:'both',view:initialTheme ?? 'reference',surface:'translucent'}
  try {
    const data = JSON.parse(localStorage.getItem(key) || '{}')
    for (const field of Object.keys(choices) as Field[]) {
      if ((choices[field] as readonly string[]).includes(data[field])) current[field]=data[field]
    }
  } catch { /* optional browser storage */ }
  if (initialTheme) current.view=initialTheme
  const listeners = new Set<() => void>()
  const notify = () => listeners.forEach(fn=>fn())
  return {
    get:()=>current,
    subscribe(fn:()=>void){ listeners.add(fn); return ()=>{listeners.delete(fn)} },
    set(field:Field,value:string){
      if (!(choices[field] as readonly string[]).includes(value) || current[field]===value) return
      current={...current,[field]:value}
      try { localStorage.setItem(key,JSON.stringify(current)) } catch { /* keep in memory */ }
      notify()
    },
  }
}
export type Display = ReturnType<typeof createDisplay>
export type Shared = {display:Display;languageStore:LanguageStore}
export function Controls({languageStore:language,display,settings=false,animate}:Shared & {settings?:boolean;animate?:()=>void}) {
  const {t}=labels(useLanguage(language))
  const mode=React.useSyncExternalStore(language.subscribe,language.mode,language.mode)
  const {placement,view,surface}=React.useSyncExternalStore(display.subscribe,display.get,display.get)
  return <div className="dr-controls">
          <label><span>{t('language')}</span><select className="dr-language" aria-label={t('language')} value={mode} onChange={event => language.choose(event.target.value)}>
            <option value="auto">{t('auto')}</option>
            {Object.entries(languages).map(([code, name]) => <option key={code} value={code} lang={code}>{name}</option>)}
          </select></label>
          <label><span>{t('appearance')}</span><select className="dr-appearance" aria-label={t('appearance')} title={t('appearance')} value={view} onChange={e=>{ animate?.(); display.set('view',e.target.value) }}>
            {(['reference','host','light','dark'] as const).map(k=><option key={k} value={k}>{t(k)}</option>)}
          </select></label>
          <label><span>{t('surface')}</span><select className="dr-surface" aria-label={t('surface')} value={surface} onChange={e=>display.set('surface',e.target.value)}>
            {(['translucent','auto','glass','solid'] as const).map(k=><option key={k} value={k}>{t(k)}</option>)}
          </select></label>
          {settings && <label><span>{t('placement')}</span><select className="dr-placement" value={placement} onChange={e=>display.set('placement',e.target.value)}>
            {choices.placement.map(k=><option key={k} value={k}>{t(k)}</option>)}
          </select></label>}
        </div>
}
export function Settings(props:Shared) {
  const {t}=labels(useLanguage(props.languageStore))
  return <section className="dr-options">
    <style>{`.dr-options {padding:16px;max-width:680px}.dr-options .dr-controls {display:grid;gap:14px}.dr-options label{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);align-items:center;gap:12px}.dr-options select{min-width:0;padding:7px;color:inherit;background:transparent;border:1px solid color-mix(in srgb,currentColor 30%,transparent);border-radius:5px}.dr-options code{display:block;margin:8px 0;overflow-wrap:anywhere}`}</style>
    <h2 style={{marginTop:0}}>{t('title')}</h2><Controls {...props} settings />
    <h3>{t('fetch')}</h3><code>/design Linear</code><code>/design linear.app --sections</code><code>/design linear.app #colors</code><code>/design Linear --offline</code>
  </section>
}
