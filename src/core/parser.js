import { parseDocument } from 'yaml';

const evidence = [
  ['极简',/\b(?:minimal(?:ist|ism)?|restrained|sparse)\b/i], ['暗色',/\b(?:dark|near-black|black background)\b/i],
  ['浅色',/\b(?:light theme|white background|off-white)\b/i], ['科技',/\b(?:technical|developer|technology)\b/i],
  ['加密货币',/\b(?:crypto(?:currency|currencies)?|bitcoin|blockchain)\b/i],
  ['金融',/\b(?:banking|finance|financial|fintech|crypto|trading)\b/i], ['效率',/\b(?:productivity|workflow|workflows)\b/i],
  ['协作',/\b(?:collaborative|collaboration)\b/i], ['编辑风',/\beditorial\b/i], ['鲜艳',/\bvibrant\b/i],
  ['电商',/\b(?:commerce|e-commerce|shopping|retail)\b/i], ['人工智能',/\b(?:AI|LLM|machine learning)\b/],
  ['紫色',/\b(?:purple|violet|lavender)\b/i], ['蓝色',/\bblue\b/i], ['绿色',/\bgreen\b/i],
  ['橙色',/\borange\b/i], ['红色',/\bred\b/i], ['黑白',/\b(?:monochrome|black and white)\b/i],
  ['圆角',/\b(?:rounded|radius)\b/i], ['等宽',/\b(?:monospace|mono)\b/i], ['无衬线',/\bsans\b/i],
  ['按钮',/\bbuttons?\b/i], ['卡片',/\bcards?\b/i], ['表格',/\btables?\b/i], ['导航',/\b(?:navbar|navigation)\b/i],
  ['仪表盘',/\bdashboards?\b/i], ['工具栏',/\btoolbars?\b/i], ['渐变',/\bgradients?\b/i],
];
const strings = value => (Array.isArray(value) ? value : [value]).filter(v=>typeof v === 'string' && v.trim());
const unique = (list, max=32) => [...new Set(strings(list).map(v=>v.trim()).filter(v=>v.length<=90))].slice(0,max);
const values = data => data && typeof data === 'object' ? Object.values(data) : strings(data);
const scalar = value => typeof value === 'string' ? value.trim() : null;

function frontmatter(text, warnings) {
  if (!/^\uFEFF?---[ \t]*\r?\n/.test(text)) {
    warnings.push('无 frontmatter，使用 Markdown 提取。');
    return { meta:{}, header:'', start:0 };
  }
  const block = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(text);
  if (!block) throw Error('未闭合的 YAML 元数据');
  const header = block[1];
  let doc = parseDocument(header);
  if (doc.errors.length) {
    // Some alpha files have a single plain description containing a literal colon-space.
    const fixed = header.replace(/^(description|属于):[ \t]+([a-zA-Z].*?: .*)$/gm,(_,key,s)=>{
      warnings.push('已按单行字符串解析 ' + key + ' 中的冒号。');
      return key + ': ' + JSON.stringify(s);
    });
    if (header !== fixed) {
      doc = parseDocument(fixed);
    }
  }
  if (doc.errors.length) throw Error('YAML 解析失败 ' + doc.errors[0].code);
  warnings.push(...doc.warnings.map(w=>'YAML ' + w.code));
  const meta = doc.toJS({maxAliasCount:20});
  if (!meta || Array.isArray(meta) || typeof meta !== 'object') throw Error('元数据必须为映射');
  return {meta,header,start:block[0].length};
}

// start/end are UTF-16 offsets in the untouched source, end exclusive.
function headings(text,start) {
  const sections=[], used=new Set(), stack=[];
  let fence;
  for (const match of text.slice(start).matchAll(/^.*$/gm)) {
    const mark=/^ {0,3}([~\x60]{3,})(.*)$/.exec(match[0]);
    if (mark) {
      if (!fence) fence=mark[1];
      else if (mark[1].startsWith(fence) && !mark[2].trim()) fence=null;
      continue;
    }
    if (fence) continue;
    const heading=/^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(match[0]);
    if (!heading) continue;
    const level=heading[1].length, title=heading[2].trim().slice(0,180);
    const base=title.toLowerCase().replace(/^\d+\.\s*/, '').replace(/[^\p{L}\p{N}]+/gu,'-').replace(/^-|-$/g,'') || 'section';
    let id=base;
    for(let i=2;used.has(id);i++) id=base+'-'+i;
    used.add(id);
    const row={id,title,level,start:start+match.index,end:text.length};
    while(stack.length && stack.at(-1).level>=level) stack.pop().end=row.start;
    stack.push(row);
    sections.push(row);
  }
  return sections;
}

function summarize(meta,body,sections,text) {
  const extract = pattern => sections.filter(s=>pattern.test(s.title)).map(s=>text.slice(s.start,s.end)).join('\n');
  const sizes = part => part.match(/\b\d+(?:\.\d+)?(?:px|rem|em)\b/gi) || [];
  const typed = values(meta.typography);
  const fonts = typed.flatMap(v=>typeof v==='string' ? [v] : strings(v?.fontFamily));
  const scale = typed.flatMap(v=>v?.fontSize ? [[v.fontSize,v.fontWeight,v.lineHeight].filter(Boolean).join(' / ')] : []);
  const components = Array.isArray(meta.components) ? meta.components : Object.keys(meta.components || {});
  const typography=extract(/typography|font/i);
  const fontNames = fonts.length ? [] : [
    ...typography.matchAll(/^\|[^|]+\|\s*([A-Za-z][\w -]{1,40}?)\s*\|\s*\d+(?:\.\d+)?px/gm),
    ...typography.matchAll(/(?:display|body|family|typeface|font)\*{0,2}:\s*\x60([A-Za-z][\w -]{1,40})\x60/gi),
  ].map(m=>m[1]);
  const textScale=sizes(typography).filter(v=>v.endsWith('px') ? parseFloat(v)>=8 && parseFloat(v)<=300 : parseFloat(v)>=0.5 && parseFloat(v)<=20);
  const yamlSpacing=unique(values(meta.spacing));
  const yamlType=unique([...fonts,...scale]);
  return {
    colors:unique([...values(meta.colors), ...body.match(/#(?:[\da-f]{8}|[\da-f]{6}|[\da-f]{3})\b/gi)||[]]),
    typography:yamlType.length ? yamlType : unique([...fontNames,...textScale]),
    spacing:yamlSpacing.length ? yamlSpacing : unique(sizes(extract(/spacing/i))),
    radius:unique([...values(meta.rounded ?? meta.radius),...body.matchAll(/(\d+(?:\.\d+)?(?:px|rem))\s+(?:border[ -])?radius|(?:border[ -])?radius\D{0,10}(\d+(?:\.\d+)?(?:px|rem))/gi)].map(v=>Array.isArray(v)?v[1]||v[2]:v)),
    components:unique([...components,...body.match(/\b(?:button|card|modal|navigation|table|input|toolbar|badge|menu|dialog|sidebar|footer|header)s?\b/gi)||[]]),
  };
}

function classifyTheme(canvas) {
  if (typeof canvas!=='string' || !/^#[\da-f]{6}$/i.test(canvas)) return null;
  const [r,g,b]=canvas.slice(1).match(/../g).map(pair=>parseInt(pair,16)/255);
  return 0.2126*r+0.7152*g+0.0722*b < 0.5 ? '暗色' : '浅色';
}

export function parseDesign(text,{slug,repositoryLicense='MIT'}) {
  if (!text.trim() || text.includes('\0')) throw Error('无效原文 ' + slug);
  const warnings=[];
  const {meta,header,start}=frontmatter(text,warnings);
  const body=text.slice(start), sections=headings(text,start);
  if (!sections.length) warnings.push('未检测到 Markdown 标题。');
  const heading=sections.find(s=>s.level===1)?.title.replace(/^Design System Inspired by\s+/i,'');
  const name=(scalar(meta.name)||heading||slug).replace(/[- ](?:design[- ])?analysis$/i,'').slice(0,100);
  const aliases=unique([slug.split('.')[0],...strings(meta.aliases)]).filter(v=>v!==slug);
  const document=scalar(meta.license) || scalar(meta.license?.url) || (meta.license != null ? JSON.stringify(meta.license) : null);
  const copying=scalar(meta.copying) || header.match(/^#.*(?:copying|sharing|attribution).*$/im)?.[0] || null;
  const analyzedBy=scalar(meta.analyzedBy);
  const reviewRequired=repositoryLicense!=='MIT' || Boolean((document && document!=='MIT') || copying || analyzedBy || /DESIGN\.md Pro/i.test(meta.version));
  const license={repository:repositoryLicense,document,analyzedBy,copying,reviewRequired,cacheAllowed:!reviewRequired};
  const metadata={version:scalar(meta.version) || (meta.alpha===true?'alpha':null),source:start?'frontmatter':'markdown'};
  const summary=summarize(meta,body,sections,text);
  const explicit=['styles','industries','tags','colors'].flatMap(key=>strings(meta[key]));
  const prose=[meta.description,body.slice(0,3000)].join('\n').replace(/\b(?:rather than|unlike|instead of|not the|as opposed to)\b[^.;\n]*/gi,'');
  const sample=[prose,...explicit,...summary.components].join(' ');
  const theme=classifyTheme(meta.colors?.canvas);
  const labels=evidence.filter(([label,pattern])=>{
    if(theme && (label==='浅色' || label==='暗色')) return label===theme;
    return pattern.test(sample);
  }).map(([label])=>label);
  const tags=unique([...explicit,...labels]);
  const missing=Object.keys(summary).filter(key=>!summary[key].length);
  if(missing.length) warnings.push('缺少提取字段 ' + missing.join(', '));
  return {name,aliases,metadata,tags,summary,sections,license,warnings,missing};
}
