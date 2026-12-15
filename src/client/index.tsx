import * as React from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { createLanguageStore, labels, useLanguage, type LanguageStore } from './language'
import { createStore } from './store'
import { DesignReferenceGallery } from './components'

export { createGalleryApi } from './api'
export { DesignReferenceGallery }
export type { GalleryProps } from './components'
export const inject = ['slots']

type Controls = { store: ReturnType<typeof createStore>; languageStore?: LanguageStore; getWorkspace?: () => string }

function useVisibility(store: Controls['store']) {
  return React.useSyncExternalStore(store.subscribe, store.snapshot, store.snapshot)
}

export function SidebarAction({ store, languageStore, wide = true }: Controls & { wide?: boolean }) {
  const visible = useVisibility(store)
  const language = React.useMemo(() => languageStore ?? createLanguageStore(), [languageStore])
  const lang = useLanguage(language)
  const title = labels(lang).t('title')
  return <button type="button" lang={lang} title={title} aria-label={title} aria-haspopup="dialog" aria-expanded={visible}
    style={{ display:'flex', alignItems:'center', gap:9, padding:'7px 10px', justifyContent:wide ? 'flex-start' : 'center', width:'100%', color:'inherit', background:'transparent',
      border:0, cursor:'pointer', font:'inherit', whiteSpace:'nowrap', overflow:'hidden' }} onClick={store.open}>
    <span aria-hidden="true" style={{ fontSize:18, lineHeight:1 }}>▦</span>{wide && <span>{title}</span>}
  </button>
}

function Overlay({ store, languageStore, getWorkspace }: Controls) {
  const visible = useVisibility(store)
  return visible ? <DesignReferenceGallery languageStore={languageStore} onClose={store.close} workspace={getWorkspace?.()} /> : null
}

export function apply(ctx: Context) {
  const slots = ctx.get('slots')
  if (!slots) return
  const store = createStore()
  const languageStore = createLanguageStore(ctx.get('locale') ?? ctx.get('i18n') ?? ctx.get('language'))
  // An optional host path only pre-fills the editable field. Saving is always explicit.
  const getWorkspace = () => {
    const value = ctx.get('workingDirectory')
    return typeof value === 'string' ? value.trim() : ''
  }
  const name = 'sidebar.footer.action'
  slots.inject(name, () => slots.register({ name, id: 'design-reference', order: 15,
    label: () => labels(languageStore.language()).t('title'), inject: () => ({ store, languageStore }) }, SidebarAction))
  slots.inject('shell.overlay', () => slots.register({ name: 'shell.overlay', id: 'design-reference', order: 15,
    inject: () => ({ store, languageStore, getWorkspace }) }, Overlay))
}
