import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {searchIndex} from '../src/core/search.js';

const index=JSON.parse(await readFile(new URL('../data/index.json',import.meta.url),'utf8'));
const load=()=>import('../src/i18n.js');

test('locale hints respect script, region and ordered browser preferences',async()=>{
  const {resolveLocale}=await load();
  for(const [expected,...hints] of [
    ['en'],['fr','auto','fr'],['en','EN-gb','ja'],['ja','auto',['sv','ja-JP','en-US']],
    ['zh-CN','zh-Hans-HK'],['zh-TW','zh-Hant-CN'],['zh-TW','zh_hk'],['zh-TW','zh-MO'],
    ['zh-CN','zh-SG'],['zh-CN','zh'],['zh-TW',null,' AUTO ',['zh-TW']],['ja','ja_JP.UTF-8']
  ]) assert.equal(resolveLocale(...hints),expected,JSON.stringify(hints));
});

test('all indexed tags have display translations, leaving raw text and brands intact',async()=>{
  const {translateTag,translateMessage}=await load();
  for(const tag of new Set(index.entries.flatMap(e=>e.tags))){
    assert.equal(translateTag(tag,'zh-CN'),tag);
    assert.match(translateTag(tag,'en'),/^[a-z -]+$/i);
    for(const lang of ['ja','zh-TW']) assert.ok(translateTag(tag,lang));
  }
  assert.equal(translateTag('仪表盘','ja'),'ダッシュボード');
  assert.equal(translateTag('仪表盘','zh-TW'),'儀表板');
  assert.equal(translateTag('加密货币','zh-TW'),'加密貨幣');
  assert.match(translateMessage('标签匹配「暗色」','en'),/tag.*dark/i);
  assert.match(translateMessage('标签匹配「仪表盘」','ja'),/ダッシュボード/);
  assert.match(translateMessage('标签匹配「仪表盘」','zh-TW'),/標籤.*儀表板/);
  assert.match(translateMessage('名称匹配「OpenAI」','en'),/OpenAI/);
  for(const text of ['linear.app','OpenAI','暗色主题原文','Dark mode by Meta']){
    assert.equal(translateTag(text,'ja'),text);
    assert.equal(translateMessage(text,'en'),text);
  }
});

test('translate index warnings, standard reasons and parameterized failures',async()=>{
  const {translateMessage}=await load();
  const messages=new Set([...index.entries.flatMap(e=>e.warnings), '精确 slug','精确名称','精确别名','当前项目偏好','无效查询参数','上游响应 HTTP 503','章节不存在','缺少提取字段 colors, typography','无效 slug','本地数据读写失败']);
  for(const text of messages){
    assert.equal(translateMessage(text,'zh-CN'),text);
    for(const lang of ['ja','en','zh-TW']) assert.notEqual(translateMessage(text,lang),text);
  }
  assert.match(translateMessage('上游响应 HTTP 503','ja'),/503/);
  for(const text of ['无效的分页参数','请先检查版本','未知字段 workspace','索引版本校验失败','已有更新正在执行','元数据必须为映射','请在图库选择项目目录','无效原文 linear.app','设计参考服务异常 (HTTP 503)','上游文档被截断，请稍后重试','来源无效']) {
    for (const lang of ['en','ja','zh-TW']) assert.notEqual(translateMessage(text,lang),text);
  }
  assert.match(translateMessage('Git blob 校验失败 design-md/x.ai/DESIGN.md','en'),/design-md\/x\.ai\/DESIGN\.md$/);
});

for(const [slug,canonical,...queries] of [
  ['linear.app','深色科技感仪表盘','dark tech dashboard','ダーク系のテックダッシュボード','深色科技感儀表板'],
  ['kraken','紫色加密货币','紫色加密貨幣','purple crypto','紫の暗号資産']
]) for(const query of queries) test('localized search '+query,()=>{
  const {items}=searchIndex(index,{query});
  assert.equal(items[0]?.slug,slug);
  const expected=searchIndex(index,{query:canonical}).items[0];
  assert.deepEqual(items[0].tags,expected.tags);
  assert.deepEqual(items[0].reasons.toSorted(),expected.reasons.toSorted());
});

test('browse leaves scores and reasons empty, while .ai stays a literal brand suffix',()=>{
  const browse=searchIndex(index,{browse:true});
  assert.ok(browse.items.every(item=>item.score===0 && item.reasons.length===0));
  const suffix=searchIndex(index,{query:'.ai'});
  assert.equal(suffix.items.length,3);
  assert.ok(suffix.items.every(item=>item.slug.endsWith('.ai') || item.name.toLowerCase().endsWith('.ai')));
});

test('brands stay atomic and the original brand spelling survives explanations',()=>{
  for (const query of ['OpenAI','Airbnb','Airtable','x.ai','Mistral.ai','opencode.ai','together.ai']) {
    const result=searchIndex(index,{query,limit:200});
    assert.equal(result.items[0].slug,query.toLowerCase());
    assert.deepEqual(result.items[0].reasons,['精确 slug']);
    assert.ok(result.items.every(item=>!item.reasons.includes('标签匹配「人工智能」')));
  }
  const {items}=searchIndex(index,{query:'OpenAIのダッシュボード'});
  assert.equal(items[0].slug,'openai');
  assert.ok(items[0].reasons.includes('名称匹配「OpenAI」'));
});

test('natural phrases, repeated synonyms and CJK punctuation give the same ranking',()=>{
  const baseline=searchIndex(index,{query:'深色科技感仪表盘'});
  for (const query of ['A dark technology dashboard with dark mode', 'ダークモードのテクノロジー系ダッシュボード', '深色、科技感的儀表板', 'ＤＡＲＫ tech dashboards', 'Please show me a dark tech dashboard.']) {
    const result=searchIndex(index,{query});
    assert.equal(result.query,query);
    assert.deepEqual(result.items.map(item=>[item.slug,item.score]), baseline.items.map(item=>[item.slug,item.score]),query);
  }
});

test('English and international labels map to the exact canonical tag',async()=>{
  const {translateTag}=await load();
  for(const tag of new Set(index.entries.flatMap(e=>e.tags))) {
    for (const lang of ['zh-CN','en','ja','zh-TW']) {
      const query=translateTag(tag,lang);
      const {items}=searchIndex(index,{query});
      assert.ok(items[0]?.reasons.includes('标签匹配「'+tag+'」'),query);
    }
  }
});
