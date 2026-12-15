import * as React from 'react'
import type { Context } from '@deepseek-ai/cordis'
import { createGalleryApi } from './api'
import { createLanguageStore, labels } from './language'
import { createDisplay, Settings } from './settings'
import { Trigger } from './dock'
import { DesignReferenceGallery } from './components'

export { createGalleryApi }
export { DesignReferenceGallery }
export type { GalleryProps } from './components'
export const inject = ['slots', 'locale']
const panelId = 'design-reference'

// DSH renders the actual button, tooltip, hover and keyboard focus around the glyph.
export function GalleryIcon(props: number | {size?:number;active?:boolean}={}) {
  const {size=18,active=false}=typeof props==='number'?{size:props}:props
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={1.7} strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="3" width="19" height="18" rx="3" fill={active ? 'currentColor' : 'none'} fillOpacity={.15}/>
    <path d="M3 10h18M10 10v11"/><rect x="13.5" y="13.5" width="4.5" height="4" rx="1" fill="currentColor" stroke="none"/>
  </svg>
}

export function apply(ctx: Context) {
  const slots = ctx.get('slots')
  const languageStore = createLanguageStore(ctx.get('locale'))
  const display = createDisplay()
  const api = createGalleryApi()
  const shared = {languageStore, display, api}
  let requestedSlug = ''
  const label = ()=>labels(languageStore.language()).t('title')
  const workspace = () => {
    const path = ctx.get('workingDirectory')
    return typeof path==='string' ? path.trim() : ''
  }
  slots.inject('main', () => slots.register({name:'main',key:panelId,
    inject:()=>({...shared,workspace:workspace(),initialQuery:requestedSlug,
      onOpened:()=>{ requestedSlug='' }})}, DesignReferenceGallery))
  slots.inject('settings.section',()=>slots.register({name:'settings.section',id:panelId,order:62,
    label,inject:()=>shared},Settings))
  slots.inject('sidebar.panellist', () => {
    let dispose: undefined | (()=>void)
    const sync=()=>{
      if (display.get().placement==='composer') { dispose?.(); dispose=undefined }
      else if (!dispose) {
        const off=slots.register({name:'sidebar.panellist',id:panelId,order:1000,label}, GalleryIcon)
        dispose=typeof off==='function'?off:()=>{}
      }
    }
    sync()
    const unsubscribe=display.subscribe(sync)
    let lastLabel=label()
    const stopLanguage=languageStore.subscribe(()=>{
      const next=label()
      if(next===lastLabel)return
      lastLabel=next
      dispose?.();dispose=undefined
      sync()
    })
    return ()=>{stopLanguage();unsubscribe();dispose?.()}
  })
  const props = (sessionId:string)=>({...shared,sessionId,workspace:workspace(),
    open:(slug:string)=>{
      const layout = ctx.get('layout')
      if (!layout) return
      requestedSlug=slug
      layout.selectPanel(panelId)
    }})
  slots.inject('conversation.input.left',()=>slots.register({name:'conversation.input.left',
    id:panelId,order:55,registrant:'dsh-design-reference',inject:props},Trigger))
}
