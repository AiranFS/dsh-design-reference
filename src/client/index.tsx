import * as React from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { createLanguageStore, labels } from './language'
import { DesignReferenceGallery } from './components'

export { createGalleryApi } from './api'
export { DesignReferenceGallery }
export type { GalleryProps } from './components'
export const inject = ['slots', 'layout', 'locale']
const panelId = 'design-reference'

// DSH renders the actual button, tooltip, hover and keyboard focus around the glyph.
export function GalleryIcon({size=18, active=false}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={1.7} strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="3" width="19" height="18" rx="3" fill={active ? 'currentColor' : 'none'} fillOpacity={.15}/>
    <path d="M3 10h18M10 10v11"/><rect x="13.5" y="13.5" width="4.5" height="4" rx="1" fill="currentColor" stroke="none"/>
  </svg>
}

export function apply(ctx: Context) {
  const slots = ctx.get('slots'), layout = ctx.get('layout')
  const languageStore = createLanguageStore(ctx.get('locale'))
  slots.inject('main', () => slots.register({ name:'main', key:panelId, inject: () => {
    const path = ctx.get('workingDirectory')
    return {languageStore, workspace:typeof path==='string' ? path.trim() : '', onClose:()=>layout.selectPanel(null)}
  }}, DesignReferenceGallery))
  slots.inject('sidebar.panellist', () => slots.register({
    name:'sidebar.panellist', id:panelId, order:1000,
    label:()=>labels(languageStore.language()).t('title'),
  }, GalleryIcon))
}
