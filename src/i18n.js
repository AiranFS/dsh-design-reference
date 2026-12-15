import en from './locales/en.json' with { type: 'json' }
import zhCN from './locales/zh-CN.json' with { type: 'json' }
import zhTW from './locales/zh-TW.json' with { type: 'json' }
import ja from './locales/ja.json' with { type: 'json' }
import ko from './locales/ko.json' with { type: 'json' }
import de from './locales/de.json' with { type: 'json' }
import fr from './locales/fr.json' with { type: 'json' }
import es from './locales/es.json' with { type: 'json' }
import ptBR from './locales/pt-BR.json' with { type: 'json' }
import ru from './locales/ru.json' with { type: 'json' }
import it from './locales/it.json' with { type: 'json' }
import id from './locales/id.json' with { type: 'json' }

export const packs = { en, 'zh-CN': zhCN, 'zh-TW': zhTW, ja, ko, de, fr, es, 'pt-BR': ptBR, ru, it, id }
export const languageNames = Object.fromEntries(Object.entries(packs).map(([id,pack])=>[id,pack.nativeName]))
export const tagLabels = Object.fromEntries(Object.keys(en.tags).map(key=>[key,
  [...new Set(Object.values(packs).map(pack=>pack.tags[key]))]
]))

export function resolveLocale(...hints) {
  for (const value of hints.flat()) {
    if (typeof value !== 'string') continue;
    const [language, ...parts] = value.trim().toLowerCase().split(/[.@]/, 1)[0].split(/[-_]/);
    if (language === 'pt') return 'pt-BR';
    if (language === 'in') return 'id';
    if (Object.hasOwn(packs,language)) return language;
    if (language !== 'zh') continue; // Includes auto and unsupported languages.
    if (parts.includes('hant')) return 'zh-TW';
    if (parts.includes('hans')) return 'zh-CN';
    return parts.some(p => ['tw', 'hk', 'mo'].includes(p)) ? 'zh-TW' : 'zh-CN';
  }
  return 'en';
}

export function translateTag(text,lang) {
  const terms=packs[resolveLocale(lang)].tags
  return Object.hasOwn(terms,text) ? terms[text] : text
}

export function translateMessage(text, lang) {
  const locale = resolveLocale(lang);
  if (locale === 'zh-CN' || typeof text !== 'string') return text;
  const {messages}=packs[locale];
  const label=key=>Object.hasOwn(messages,key) ? messages[key] : key;
  const reason = text.match(/^(名称匹配|标签匹配|色彩匹配|排版匹配|组件匹配|间距匹配|圆角匹配)「(.+)」$/u);
  if (reason) {
    const value = reason[1] === '标签匹配' ? translateTag(reason[2], locale) : reason[2];
    return label(reason[1]) + (locale !== 'ja' && locale !== 'zh-TW' ? ' “' + value + '”' : '「' + value + '」');
  }
  const warning = text.match(/^已按单行字符串解析 (.+) 中的冒号。$/u);
  if (warning) {
    return messages.colonWarning.replace('{field}',warning[1]);
  }
  // Translate only recognized prefixes. Keep paths, slugs, fields and codes verbatim.
  const detail = text.match(/^(上游响应 HTTP|缺少提取字段|未知字段|字段无效|YAML 解析失败|无效原文|Git blob 校验失败|无效的 Git 文件|索引条目错误|设计参考服务异常) (.+)$/u);
  return detail ? label(detail[1]) + ' ' + detail[2] : label(text);
}
