import * as React from 'react'
import type { Entry, GalleryApi } from './api'
import {referenceScheme} from './appearance.js'
import { useLabels } from './language'

const rowHeight=46
const useLayout = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect
const clamp=(n:number,last:number)=>Math.max(0,Math.min(n,last))
type Drag = {id:number; start:number; y:number; target:number; moved:boolean}

// Prefer snapshot cache state for instant display; fall back to offline probe only when omitted.
function Badge({slug,api,cached:initialCached,known}:{slug:string;api:GalleryApi;cached?:boolean;known?:boolean}){
  const {t}=useLabels()
  const [probed,setProbed]=React.useState<boolean>()
  React.useEffect(()=>{
    if(known!==undefined || initialCached!==undefined)return
    const request=new AbortController()
    const timer=setTimeout(()=>{
      api.read({slug,fetch:false,limit:1,offset:0},request.signal).then(result=>{
        if(!request.signal.aborted)setProbed(result.available)
      }).catch(()=>{if(!request.signal.aborted)setProbed(undefined)})
    },60)
    return ()=>{clearTimeout(timer);request.abort()}
  },[api,slug,initialCached,known])
  const value=known ?? initialCached ?? probed
  return <small className="dr-cache" data-cached={value}>{value===undefined?'—':t(value?'hasCache':'noCache')}</small>
}

export function ReferencePicker({items,entry,onSelect,api,known}:{items:Entry[];entry:Entry;onSelect:(slug:string)=>void;api:GalleryApi;known:Map<string,boolean>}){
  const {t,lang,tagLabel}=useLabels()
  const list=React.useRef<HTMLDivElement>(null)
  const drag=React.useRef<Drag|null>(null)
  const id=React.useId()
  const index=entry?items.indexOf(entry):-1, last=items.length-1
  const first=clamp(Math.max(0,index)-1,Math.max(0,last-2))
  const choose=React.useCallback((next:number)=>{if(last<0)return;onSelect(items[clamp(next,last)].slug)},[items,last,onSelect])
  const position=React.useRef(index)
  useLayout(()=>{position.current=index},[index])
  React.useEffect(()=>{
    const el=list.current
    if(!el || last<1)return
    let delta=0, time=0
    function wheel(e:WheelEvent){
      if(e.ctrlKey || !e.deltaY || Math.abs(e.deltaX)>Math.abs(e.deltaY))return
      const direction=Math.sign(e.deltaY)
      const next=position.current+direction
      if(next<0 || next>last)return
      e.preventDefault()
      if(e.timeStamp-time>160 || Math.sign(delta)!==direction)delta=0
      time=e.timeStamp
      delta+=e.deltaMode===0?e.deltaY:direction*rowHeight
      if(Math.abs(delta)>=rowHeight){delta=0;position.current=next;choose(next)}
    }
    el.addEventListener('wheel',wheel,{passive:false})
    return ()=>el.removeEventListener('wheel',wheel)
  },[choose,last])
  function move(e:React.PointerEvent<HTMLDivElement>){
    const d=drag.current
    if(!d || d.id!==e.pointerId)return
    const distance=d.y-e.clientY
    if(Math.abs(distance)>5)d.moved=true
    if(d.moved)choose(d.start+Math.round(distance/rowHeight))
  }
  if(!items.length || !entry || index<0)return null
  return <div className="dr-picker">
    <div className="dr-choice" role="listbox" tabIndex={0} ref={list} aria-label={t('gallery')}
      aria-activedescendant={id+'-'+index} onKeyDown={e=>{
        if(e.nativeEvent.isComposing || e.altKey || e.metaKey || e.ctrlKey)return
        const next=({ArrowDown:index+1,ArrowUp:index-1,PageDown:index+10,PageUp:index-10,Home:0,End:last} as Record<string,number>)[e.key]
        if(typeof next==='number'){e.preventDefault();choose(next)}
      }} onPointerDown={e=>{
        if(!e.isPrimary || e.button!==0 || last===0)return
        const option=(e.target as HTMLElement).closest<HTMLElement>('[role=option]')
        if(!option)return
        e.currentTarget.focus({preventScroll:true});e.currentTarget.setPointerCapture(e.pointerId)
        drag.current={id:e.pointerId,start:index,y:e.clientY,target:Number(option.dataset.index),moved:false}
      }} onPointerMove={move} onPointerUp={e=>{
        const d=drag.current
        if(!d || d.id!==e.pointerId)return
        move(e);if(!d.moved)choose(d.target)
        drag.current=null
      }} onLostPointerCapture={()=>{drag.current=null}} onPointerCancel={()=>{drag.current=null}}>
      {items.slice(first,first+3).map((item,n)=>{
        const i=first+n
        const scheme=referenceScheme(item.tags)==='light'?(lang==='zh-CN'?'亮色':tagLabel('浅色')):tagLabel('暗色')
        const tags=[scheme,...(item.tags??[]).filter(tag=>tag!=='浅色'&&tag!=='暗色').map(tagLabel)].join(' · ')
        return <div key={item.slug} id={id+'-'+i} role="option" aria-selected={i===index} aria-posinset={i+1}
          aria-setsize={items.length} data-index={i} data-slug={item.slug} style={{height:rowHeight}}
          onClick={e=>{if(e.detail===0)choose(i)}}>
          <div className="dr-item-text">
            <div><span title={item.name}>{item.name}</span><Badge slug={item.slug} api={api} cached={item.cached} known={known.get(item.slug)}/></div>
            <span className="dr-item-tags" title={tags}>{tags}</span>
          </div>
          <div className="dr-strip" aria-hidden="true">{item.summary?.colors?.slice(0,5).map((c,j)=><i key={j} title={c} style={{backgroundColor:c}}/>)}</div>
        </div>
      })}
    </div>
    {last>0 && <div className="dr-seek">
      <button type="button" aria-label={t('prevRef')} disabled={!index} onClick={()=>choose(index-1)}>‹</button>
      <input aria-label={t('gallery')} aria-valuetext={entry.name} type="range" min={1} max={items.length} step={1} value={index+1} onChange={e=>choose(e.currentTarget.valueAsNumber-1)}/>
      <span>{index+1} / {items.length}</span>
      <button type="button" aria-label={t('nextRef')} disabled={index===last} onClick={()=>choose(index+1)}>›</button>
    </div>}
  </div>
}
