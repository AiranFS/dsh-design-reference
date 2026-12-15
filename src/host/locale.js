import { packs, resolveLocale } from '../i18n.js'

export function hostLanguage(hint) {
  return resolveLocale(hint, process.env.LC_ALL, process.env.LC_MESSAGES, process.env.LANG, Intl.DateTimeFormat().resolvedOptions().locale)
}
export const labels = Object.fromEntries(Object.entries(packs).map(([lang,pack])=>[lang,pack.host]))
