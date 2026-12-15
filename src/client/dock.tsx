import * as React from 'react'
import {createGalleryApi, type Entry, type GalleryApi} from './api'
import {referenceScheme} from './appearance.js'
import {ReferencePicker} from './picker'
import {Reader} from './detail'
import {LanguageContext, labels, useLanguage, errorText} from './language'
import type {Shared} from './settings'
import css from './dock.css'

type Props = Shared & {api?:GalleryApi; sessionId:string; workspace:string; open:(slug:string)=>void}
const defaultApi = createGalleryApi()
const useLayout = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect
export function Trigger(props:Props){
  const {display,sessionId}=props
  const prefs=React.useSyncExternalStore(display.subscribe,display.get,display.get)
  return sessionId && prefs.placement!=='sidebar' ? <Launcher key={sessionId} {...props}/> : null
}

function Launcher(props:Props){
  const lang=useLanguage(props.languageStore)
  const {t}=labels(lang)
  const anchor=React.useRef<HTMLButtonElement>(null)
  const panel=React.useRef<HTMLElement>(null)
  const [expanded,setExpanded]=React.useState(false)
  const id=React.useId()
  useLayout(()=>{
    const button=anchor.current!, box=panel.current!
    button.popoverTargetElement=box
    const toggle=()=>setExpanded(box.matches(':popover-open'))
    box.addEventListener('toggle',toggle)
    return ()=>{box.removeEventListener('toggle',toggle);button.popoverTargetElement=null}
  },[])
  useLayout(()=>{
    if(!expanded)return
    const button=anchor.current!, box=panel.current!
    // Look only within the local composer. Use geometry, never editor contents.
    let editor:HTMLElement|null=null
    for(let parent=button.parentElement,depth=0;parent && depth<7;parent=parent.parentElement,depth++){
      if(parent.matches('main,body,html'))break
      editor=parent.querySelector<HTMLElement>('textarea,[contenteditable="true"],[role="textbox"]')
      if(editor)break
    }
    const place=()=>{
      const r=button.getBoundingClientRect(), root=document.documentElement
      const top=10+(parseFloat(getComputedStyle(root).getPropertyValue('--dsh-frame-chrome-top'))||0)
      const w=Math.min(384,root.clientWidth-20), h=root.clientHeight
      const draft=editor?.getBoundingClientRect()
      const edge=draft && draft.width && draft.top>top+260 && draft.top<r.top && draft.bottom>=r.top-56 ? draft.top : r.top
      const above=edge-top-8, below=h-r.bottom-18
      const up=above>=below
      Object.assign(box.style,{width:w+'px',left:Math.max(10,Math.min(r.right-w,root.clientWidth-w-10))+'px',
        top:up?'auto':r.bottom+8+'px',bottom:up?h-edge+8+'px':'auto',
        maxHeight:Math.max(0,Math.min(540,Math.max(above,below)))+'px'})
    }
    place()
    box.querySelector('input')?.focus({preventScroll:true})
    const observer=new ResizeObserver(place)
    observer.observe(button)
    if(editor)observer.observe(editor)
    if(button.parentElement)observer.observe(button.parentElement)
    const scroll=(e:Event)=>{if(!(e.target instanceof Node) || !box.contains(e.target))place()}
    window.addEventListener('scroll',scroll,true);window.addEventListener('resize',place)
    return ()=>{observer.disconnect();window.removeEventListener('scroll',scroll,true);window.removeEventListener('resize',place)}
  },[expanded])
  return <LanguageContext.Provider value={lang}><style>{css}</style>
    <button ref={anchor} type="button" className="dr-trigger" aria-haspopup="dialog" aria-controls={id} aria-expanded={expanded}
      title={t('title')+' · /design'}>{t('title')}</button>
    <section ref={panel} id={id} popover="auto" role="dialog" className="dr-dock" aria-label={t('title')}
      onKeyDown={e=>{e.stopPropagation();if(e.key==='Enter' && e.target instanceof HTMLInputElement && !e.nativeEvent.isComposing)e.preventDefault()}}>
      {expanded && <QuickRead {...props} close={()=>panel.current?.hidePopover()}/>}
    </section>
  </LanguageContext.Provider>
}

function QuickRead({api=defaultApi,workspace,open,languageStore,close}:Props & {close:()=>void}){
  const {t,errorLabel,toneLabel}=labels(useLanguage(languageStore))
  const [query,setQuery]=React.useState('')
  const [tone,setTone]=React.useState<'all'|'light'|'dark'>('all')
  const [items,setItems]=React.useState<Entry[]>([])
  const [slug,setSlug]=React.useState('')
  const [error,setError]=React.useState('')
  const [busy,setBusy]=React.useState(true)
  React.useEffect(()=>{
    const controller=new AbortController()
    const {signal}=controller
    setBusy(true);setError('')
    const timer=setTimeout(async()=>{
      try {
        const q=query.trim()
        const result=(!q && api.peek(workspace)) || await api.gallery(q,workspace,signal)
        if(!signal.aborted) setItems(result.items)
      }catch(e){if(!signal.aborted){setItems([]);setError(errorText(e))}}
      finally{if(!signal.aborted)setBusy(false)}
    },query?160:0)
    return ()=>{clearTimeout(timer);controller.abort()}
  },[api,query,workspace])
  const [known,setKnown]=React.useState(new Map<string,boolean>())
  const lightCount=React.useMemo(()=>items.filter(item=>referenceScheme(item.tags)==='light').length,[items])
  const counts={all:items.length,light:lightCount,dark:items.length-lightCount}
  const filtered=React.useMemo(()=>tone==='all'?items:items.filter(item=>referenceScheme(item.tags)===tone),[items,tone])
  const entry=filtered.find(item=>item.slug===slug) || filtered[0]
  return <>
    <header><strong>{t('title')}</strong>
      <button type="button" disabled={busy} onClick={()=>{close();open(entry?.slug ?? '')}}>{t('openGallery')} ↗</button>
      <button type="button" aria-label={t('close')} onClick={close}>×</button>
    </header>
    <div className="dr-scroll">
      <input type="search" placeholder={t('searchHint')} aria-label={t('search')} value={query} onChange={e=>{setQuery(e.target.value);setSlug('');setBusy(true)}}/>
      {!busy && !error && items.length>0 && <div className="dr-tones" role="group" aria-label={t('gallery')}>
        {(['all','light','dark'] as const).map(key=><button key={key} type="button" data-tone={key} aria-pressed={tone===key}
          onClick={()=>{
            setTone(key)
            const next=key==='all'?items:items.filter(x=>referenceScheme(x.tags)===key)
            setSlug(next.some(x=>x.slug===slug)?slug:'')
          }}>{toneLabel(key)} <span>{counts[key]}</span></button>)}
      </div>}
      {busy?<p role="status">{t('searching')}</p>:error?<p role="alert">{errorLabel(error)}</p>:entry?<>
        <ReferencePicker api={api} known={known} items={filtered} entry={entry} onSelect={setSlug}/>
        <div className="dr-row"><code>/design {entry.slug}</code>
          {entry.sourceUrl?.startsWith('https://') && <a href={entry.sourceUrl} target="_blank" rel="noopener noreferrer">{t('link')} ↗</a>}</div>
        <Reader key={entry.slug} entry={entry} api={api} compact onRead={available=>setKnown(old=>new Map(old).set(entry.slug,available))}/>
      </>:<p>{t('empty')}</p>}
    </div>
  </>
}
