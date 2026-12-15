// Derive display colors only. The original tokens are kept intact for copying.
const rgb = hex => [1,3,5].map(i=>parseInt(hex.slice(i,i+2),16))
function mix(a,b,t) {
  const dest=rgb(b)
  return '#'+rgb(a).map((n,i)=>Math.round(n+(dest[i]-n)*t).toString(16).padStart(2,'0')).join('')
}
function luminance(hex) {
  return rgb(hex).reduce((sum,c,i)=>{
    const v=c/255
    return sum+[.2126,.7152,.0722][i]*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
  },0)
}
export function contrast(a,b) {
  const x=luminance(a)+.05,y=luminance(b)+.05
  return Math.max(x/y,y/x)
}
const ink = hex => luminance(hex)>.179 ? '#000000' : '#ffffff'
function readable(hex,bgs,target) {
  const end=ink(bgs[0])
  for(let i=0;i<=100;i+=2){
    const candidate=mix(hex,end,i/100)
    if(bgs.every(bg=>contrast(bg,candidate)>=target))return candidate
  }
  return end
}
function numberFrom(values,min,max,fallback){
  const px=values.filter(v=>/^\d+(?:\.\d+)?px$/.test(v)).map(parseFloat).filter(x=>x>=min&&x<=max)
  return px[0]??fallback
}
export function referenceScheme(tags = [], fallback = 'dark') {
  if (tags.includes('浅色')) return 'light'
  if (tags.includes('暗色')) return 'dark'
  return fallback
}

// Keep the highest-ranked result first, then browse its peers before changing scheme.
export function groupReferences(entries, hostScheme) {
  const groups = new Map()
  for (const entry of entries) {
    const scheme = referenceScheme(entry.tags, hostScheme)
    if (!groups.has(scheme)) groups.set(scheme, { scheme, items: [] })
    groups.get(scheme).items.push(entry)
  }
  return [...groups.values()]
}

export function appearance(entry,mode='reference',hostScheme='dark') {
  const source=mode==='reference'?entry:null
  const {colors=[],spacing=[],radius=[],typography=[]}=source?.summary??{}
  const tags=source?.tags??[]
  const palette=colors.filter(v=>/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)).map(v=>v.length===4?'#'+[...v.slice(1)].map(c=>c+c).join(''):v.toLowerCase())
  const scheme=mode==='dark'||mode==='light'?mode:
    referenceScheme(tags,hostScheme)
  const dark=scheme==='dark'
  const neutral=dark?'#131419':'#f9f9fa'
  const mono=tags.includes('黑白')
  const chromatic=palette.filter(c=>Math.max(...rgb(c))-Math.min(...rgb(c))>52)
  const brand=(!mono && chromatic[0]) || palette.find(c=>contrast(c,neutral)>3) || (dark?'#9bb9ff':'#3258a4')
  const alt=chromatic.find(c=>contrast(c,brand)>1.55) || mix(brand,ink(brand),.37)
  const canvas=palette.find(c=>dark ? luminance(c)<.025 : luminance(c)>.85) || neutral
  const bg=mix(mix(canvas,neutral,.40),brand,dark ? .115 : .085)
  const panel=dark?mix(bg,'#ffffff',.04):mix(bg,'#ffffff',.72)
  const raised=dark?mix(panel,'#ffffff',.045):mix(panel,brand,.05)
  const selected=mix(panel,brand,dark ? .14 : .12)
  const surfaces=[bg,panel,raised,selected]
  const text=readable(dark?'#f5f6fb':'#191a20',surfaces,8)
  const accent=readable(brand,surfaces,5.1)
  const muted=readable(mix(bg,text,.56),surfaces,5.4)
  const round=numberFrom(radius,5,22,9)
  const gap=numberFrom(spacing,10,18,12)
  const family=typography.map(s=>s.split(',')[0].trim().replace(/^['"]|['"]$/g,'')).find(n=>/^[\p{L}][\p{L}\d -]{1,45}$/u.test(n))
  const font=family?'"'+family+'", ':''
  const weight=typography.map(s=>s.match(/^\d+px\s*\/\s*([5-8]\d\d)\b/)?.[1]).find(Boolean) || '650'
  const vars={ '--bg':bg,'--panel':panel,'--raised':raised,'--selected':selected,'--text':text,'--accent':accent,
    '--muted':muted,'--inverse':ink(accent),'--border':mix(panel,text,dark ? .19 : .16),
    '--brand':brand,'--on-brand':ink(brand),'--alt':alt,'--round':round+'px','--gap':gap+'px',
    '--control-r':(radius[0]==='9999px'?30:Math.min(12,round))+'px',
    '--title-font':font+(tags.includes('编辑风') && !tags.includes('无衬线') && !typography.some(s=>/sans-serif/i.test(s))?'Georgia,serif':'system-ui,sans-serif'),
    '--title-weight':weight }
  return {vars,scheme}
}
