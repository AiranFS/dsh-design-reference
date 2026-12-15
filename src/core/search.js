import { assertSlug } from './builder.js';
import { tagLabels } from '../i18n.js';

export function exactEntry(index,slug) {
  assertSlug(slug);
  const entry=index.entries.find(item=>item.slug===slug);
  if(!entry) throw Error('请使用检索结果中的精确 slug');
  return entry;
}

// Additional query phrases. All four display labels are searchable as well.
const synonyms = {
  暗色: ['dark mode','dark theme','near-black','黑暗模式','暗黑','ダークモード','ダークテーマ','暗い'],
  浅色: ['light mode','light theme','明亮','亮色','ライトモード','明るい'],
  科技: ['technology','technical','developer','科技感','技术','技術','テクノロジー','ハイテク','テクニカル'],
  极简: ['minimal','minimalism','简约','簡約','简洁','簡潔','シンプル','ミニマリスト'],
  仪表盘: ['dashboards','control panel','数据面板','數據面板','控制台','控制臺','看板','仪表板','儀表盤','管理画面'],
  加密货币: ['crypto','cryptocurrencies','bitcoin','blockchain','数字货币','數位貨幣','數字貨幣','虚拟货币','虛擬貨幣','仮想通貨','暗号通貨','クリプト'],
  金融: ['banking','financial','fintech','ファイナンス'],
  效率: ['workflow','workflows','生產力'],
  协作: ['collaborative','協働','共同作業'],
  编辑风: ['editorial style','杂志风','雜誌風','雑誌風'],
  鲜艳: ['colorful','鮮艷','カラフル'],
  电商: ['ecommerce','shopping','retail','電子商務','电子商务','通販','ショッピング'],
  人工智能: ['ai','llm','machine learning','機械学習'],
  紫色: ['violet','lavender','パープル','紫'],
  蓝色: ['ブルー','青','蓝','藍'],
  绿色: ['グリーン','緑','绿','綠'],
  橙色: ['橘色'],
  红色: ['レッド','赤','红','紅'],
  黑白: ['black and white','black & white','monochromatic','白黒','モノトーン'],
  圆角: ['rounded','radius','border radius','角丸め'],
  等宽: ['monospaced','mono','等幅フォント'],
  无衬线: ['sans-serif','sans','無襯線體','ゴシック体'],
  按钮: ['button','按键','按鍵'],
  卡片: ['card'],
  表格: ['table','表組み'],
  导航: ['navbar','navigation bar','導航','ナビ','ナビゲーションバー'],
  工具栏: ['toolbars','工具欄'],
  渐变: ['gradients','漸變','渐层'],
};
const terms = new Map();
for (const [tag,labels] of Object.entries(tagLabels)) {
  for (const phrase of [tag,...labels,...(synonyms[tag] || [])]) terms.set(phrase.toLowerCase(),tag);
}

// Consume longer phrases first. Latin tokens include dots and hyphens so that
// "ai" never splits OpenAI, Mistral.ai or a component like button-on-dark.
const phrases = [...terms.keys()].sort((a,b)=>b.length-a.length).map(phrase=>{
  const escaped=phrase.replace(/[.*+?^$(){}|[\]\\]/g,'\\$&');
  return /[a-z]$/.test(phrase) ? escaped+'(?![a-z0-9_.-])' : escaped;
});
const tokenPattern = new RegExp(phrases.join('|')+'|[#.]?[a-z0-9_][a-z0-9_.-]*','gu');
const filler = new Set(['a','an','the','of','in','with','and','for','on','to','i','want','please','show','me','style','design','mode','theme']);

function queryParts(term) {
  if (!term) return [];
  const text=term.normalize('NFKC').replace(/\.(?=\s|$)/g,' ').replace(/\s+/g,' ');
  const parts=new Set();
  for(const [word] of text.matchAll(tokenPattern)) {
    if(!filler.has(word)) parts.add(terms.get(word) || word);
    if(parts.size===12) break;
  }
  return parts.size ? parts : [term];
}

function rank(row,term,parts,preference) {
  const slug=row.slug.toLowerCase(), name=row.name.toLowerCase();
  const aliases=row.aliases.map(s=>s.toLowerCase());
  const reasons=[];
  let score=0;
  if (slug===term) { score=1200; reasons.push('精确 slug'); }
  else if (aliases.includes(term)) { score=1100; reasons.push('精确别名'); }
  else if (name===term) { score=1000; reasons.push('精确名称'); }
  else {
    const fields=[['名称',80,[row.name,row.slug,...row.aliases]], ['标签',45,row.tags], ['色彩',32,row.summary.colors],
      ['排版',30,row.summary.typography], ['组件',28,row.summary.components], ['间距',20,row.summary.spacing], ['圆角',20,row.summary.radius]];
    for (const part of parts) {
      for(const [label,weight,values] of fields) {
        const match=values.find(value=>value.toLowerCase().includes(part));
        if(match) { score+=weight; reasons.push(label+'匹配「'+match+'」'); break; }
      }
    }
    score=Math.min(900,score);
  }
  if(preference?.slug===row.slug && (score || !term)) { score+=5; reasons.push('当前项目偏好'); }
  return {...row,score,reasons};
}

export function searchIndex(index,{query='',limit=3,browse=false,preference=null}={}) {
  if(typeof query!=='string' || !Number.isSafeInteger(limit) || limit<1) throw Error('无效查询参数');
  query=query.trim().slice(0,512);
  const term=query.toLowerCase();
  const parts=queryParts(term);
  const matches=term || browse===true ? index.entries.map(row=>rank(row,term,parts,preference)).filter(item=>!term || item.score) : [];
  matches.sort((a,b)=>b.score-a.score || a.slug.localeCompare(b.slug,'en'));
  return {query,indexId:index.indexId,commit:index.commit,total:matches.length,preference,items:matches.slice(0,Math.min(200,limit))};
}
