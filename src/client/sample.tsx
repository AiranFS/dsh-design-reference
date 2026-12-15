import * as React from 'react'
import { useLabels } from './language'
import type { Entry } from './api'

function luminance(hex:string) {
  return [1,3,5].reduce((sum,i,k)=>{
    const v=parseInt(hex.slice(i,i+2),16)/255
    return sum + [.2126,.7152,.0722][k]*(v<=.04045 ? v/12.92 : ((v+.055)/1.055)**2.4)
  },0)
}
function appearance(entry:Entry) {
  const {colors=[], radius=[], spacing=[], typography=[]}=entry.summary ?? {}
  const palette=colors.filter(v=>/^#(?:[a-f0-9]{3}|[a-f0-9]{6})$/i.test(v))
    .map(v=>v.length===4 ? '#'+v.slice(1).split('').map(c=>c+c).join('') : v)
  const ordered=[...palette].sort((a,b)=>luminance(a)-luminance(b))
  const dark=entry.tags?.includes('暗色')
  const surface=(dark?ordered[0]:ordered.at(-1)) || (dark?'#111827':'#ffffff')
  const accent=palette.find(c=>Math.abs(luminance(c)-luminance(surface))>.08) || (dark?'#93c5fd':'#2355ad')
  const ink=(color:string)=>luminance(color)>.179?'#000000':'#ffffff'
  const ratio=(luminance(accent)+.05)/(luminance(ink(accent))+.05)
  const length=(list:string[],low:number,high:number,fallback:number)=>list.find(s=>/^\d+(?:\.\d+)?px$/.test(s) && parseFloat(s)>=low && parseFloat(s)<=high) || fallback+'px'
  const sizes=typography.map(v=>v.match(/^(\d+(?:\.\d+)?)px(?:\s*\/\s*(\d+))?/)).filter(Boolean)
  function type(min:number,max:number,preferred:number,weight:number) {
    const match=sizes.filter(v=>Number(v![1])>=min && Number(v![1])<=max).sort((a,b)=>Math.abs(+a![1]-preferred)-Math.abs(+b![1]-preferred))[0]
    return {fontSize:(Number(match?.[1])||preferred)+'px',fontWeight:Math.min(900,Math.max(300,Number(match?.[2])||weight))}
  }
  const family=typography.find(v=>/^[\p{L}][\p{L}\d -]{1,48}$/u.test(v))
  const style={ '--demo-bg':surface,'--demo-ink':ink(surface),'--demo-accent':accent,'--demo-on':ink(accent),
    '--demo-gap':length(spacing,10,18,12),'--demo-r':length(radius,5,16,8),
    fontFamily:family ? '"'+family+'",system-ui,sans-serif' : 'system-ui,sans-serif' } as React.CSSProperties
  return {style,accent,contrast:Math.max(ratio,1/ratio).toFixed(2),heading:type(21,36,28,650),body:type(14,18,16,400),caption:type(11,13,12,500)}
}

const tabs=['overview','form','activity'] as const
const rows=[['design','complete','09:40'],['reviewDemo','draft','11:20'],['report','published','14:10']] as const
const series=[[28,44,35,52,41,66,60,73,51,79,66,92],[49,34,55,56,76,67,89,82,61,54,56,71]]

export function useSampleState() {
  const [tab,setTab]=React.useState<typeof tabs[number]>('overview')
  const [metric,setMetric]=React.useState(0)
  const [draft,setDraft]=React.useState<string|null>(null)
  const [weekly,setWeekly]=React.useState(true)
  const [saved,setSaved]=React.useState(false)
  const [onlyDone,setOnlyDone]=React.useState(false)
  return {tab,setTab,metric,setMetric,draft,setDraft,weekly,setWeekly,saved,setSaved,onlyDone,setOnlyDone}
}

export type SampleState = ReturnType<typeof useSampleState>
export function Sample({entry,state}:{entry:Entry;state:SampleState}) {
  const {t,lang}=useLabels()
  const look=React.useMemo(()=>appearance(entry),[entry])
  const {tab,setTab,metric,setMetric,draft,setDraft,weekly,setWeekly,saved,setSaved,onlyDone,setOnlyDone}=state
  const id=React.useId().replace(/:/g,'')
  const name=draft ?? t('exampleTitle')
  const number=new Intl.NumberFormat(lang)
  const percent=new Intl.NumberFormat(lang,{style:'percent',maximumFractionDigits:1})
  const points=series[metric].map((n,i)=>[i*30,100-n].join(',')).join(' ')
  return <section className="dr-example" aria-label={t('preview')}>
    <div className="dr-row"><h3>{t('preview')}</h3><small className="dr-muted">{t('sampleHint')}</small></div>
    <div className="dr-switcher" role="group" aria-label={t('preview')}>
      {tabs.map(key=><button type="button" key={key} aria-pressed={tab===key} onClick={()=>setTab(key)}>{t(key)}</button>)}
    </div>
    <div className="dr-demo" style={look.style} data-view={tab}>
      <div className="dr-demo-head"><span><i/>{t('mockTitle')}</span><small>{t('weekly')}</small></div>
      {tab==='overview' && <>
        <div className="dr-metrics">{(['visits','conversion'] as const).map((key,i)=>
          <button type="button" key={key} aria-pressed={metric===i} onClick={()=>setMetric(i)}>
            <span>{t(key)}</span><strong style={look.heading}>{i===0?number.format(24860):percent.format(.064)}</strong>
          </button>)}</div>
        <svg className="dr-chart" viewBox="0 0 330 104" preserveAspectRatio="none" role="img" aria-label={t(metric?'conversion':'visits')}>
          <defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop stopColor="var(--demo-accent)" stopOpacity=".36"/><stop offset="1" stopColor="var(--demo-accent)" stopOpacity=".02"/></linearGradient></defs>
          {[22,56,90].map(y=><path key={y} d={'M0 '+y+'h330'} stroke="currentColor" strokeDasharray="3 4" opacity=".17"/>)}
          <polygon points={'0,104 '+points+' 330,104'} fill={'url(#'+id+')'} />
          <polyline points={points} stroke="var(--demo-accent)" strokeWidth="3" vectorEffect="non-scaling-stroke" fill="none" strokeLinejoin="round"/>
        </svg>
        <div className="dr-row"><span>{t('progress')} · {percent.format(.72)}</span><button className="dr-demo-primary" type="button" onClick={()=>setTab('activity')}>{t('details')} ↗</button></div>
        <progress aria-label={t('progress')} max={100} value={72}/>
      </>}
      {tab==='form' && <form className="dr-demo-form" onSubmit={e=>{e.preventDefault();if(name.trim())setSaved(true)}}>
        <label>{t('projectName')}<input maxLength={64} required value={name} onChange={e=>{setDraft(e.target.value);setSaved(false)}} /></label>
        <label><input type="checkbox" checked={weekly} onChange={e=>{setWeekly(e.target.checked);setSaved(false)}}/>{t('newsletter')}</label>
        <div className="dr-controls"><button className="dr-demo-primary" type="submit" disabled={!name.trim()}>{t('save')}</button>
          <button type="button" onClick={()=>{setDraft(null);setWeekly(true);setSaved(false)}}>{t('cancel')}</button>
          <button type="button" disabled>{t('disabled')}</button></div>
        <small role="status">{saved?'✓ '+t('savedDemo')+' · '+name:t('sampleHint')}</small>
      </form>}
      {tab==='activity' && <>
        <div className="dr-controls">{(['showAll','complete'] as const).map((key,i)=><button type="button" key={key} aria-pressed={onlyDone===!!i} onClick={()=>setOnlyDone(!!i)}>{t(key)}</button>)}</div>
        <ul>{rows.filter(([,state])=>!onlyDone||state==='complete').map(([title,state,time])=><li key={title}>
          <time>{time}</time><b>{t(title)}</b><span>{t(state)}</span></li>)}</ul>
        <button type="button" onClick={()=>setTab('overview')}><span aria-hidden="true">← </span>{t('back')}</button>
      </>}
      <div className="dr-type-scale" aria-label={t('typeScale')}>
        <strong style={look.heading}>{t('exampleTitle')}</strong>
        <span style={look.body}>{t('exampleBody')}</span>
        <small style={look.caption}>Aa · {look.heading.fontSize} / {look.body.fontSize} / {look.caption.fontSize}</small>
      </div>
    </div>
    <div className="dr-row dr-example-caption"><span>{t('sample')} · {look.accent}</span><span>{t('contrast')} {look.contrast}∶1</span></div>
  </section>
}
