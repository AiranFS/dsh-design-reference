import { packs } from '../i18n.js'
export type Language = keyof typeof packs
export type Key = keyof typeof packs.en.ui
export function text(key: Key, lang: Language) { return packs[lang].ui[key] }
