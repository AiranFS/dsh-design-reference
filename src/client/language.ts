import * as React from 'react'
import { languageNames, resolveLocale, translateMessage, translateTag } from '../i18n.js'
import { text, type Language, type Key } from './messages'

type Mode = Language | 'auto'
type HostLocale = {
  getSnapshot?: () => { active?: string } | string
  subscribe?: (listener: () => void) => () => void
  language?: string
  locale?: string
}
const storageKey = 'dsh-design-reference.language'
export const languages = languageNames as Record<Language,string>

export function createLanguageStore(host?: HostLocale | string, browser = typeof window === 'undefined' ? undefined : window) {
  function read(): Mode {
    try {
      const value = browser?.localStorage.getItem(storageKey)
      if (value && Object.hasOwn(languages, value)) return value as Language
    } catch { /* Browser storage can be disabled. */ }
    return 'auto'
  }
  let mode = read()
  function language(): Language {
    if (mode !== 'auto') return mode
    const state = typeof host === 'string' ? host : host?.getSnapshot?.()
    return resolveLocale(typeof state === 'string' ? state : state?.active,
      typeof host === 'object' && host?.language, typeof host === 'object' && host?.locale,
      browser?.document.documentElement.lang, browser?.navigator.languages, browser?.navigator.language)
  }
  const listeners = new Set<() => void>()
  const notify = () => { for (const listener of listeners) listener() }
  function storage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) { mode = read(); notify() }
  }
  let disconnect: (() => void) | undefined
  function subscribe(listener: () => void) {
    listeners.add(listener)
    if (listeners.size === 1) {
      const unsubscribe = typeof host === 'object' ? host?.subscribe?.(notify) : undefined
      const observer = browser?.MutationObserver && new browser.MutationObserver(notify)
      if (browser) observer?.observe(browser.document.documentElement, { attributes:true, attributeFilter:['lang'] })
      browser?.addEventListener('languagechange', notify)
      browser?.addEventListener('storage', storage)
      disconnect = () => {
        unsubscribe?.(); observer?.disconnect()
        browser?.removeEventListener('languagechange', notify)
        browser?.removeEventListener('storage', storage)
      }
    }
    return () => {
      listeners.delete(listener)
      if (!listeners.size) { disconnect?.(); disconnect = undefined }
    }
  }
  function choose(value: string) {
    if (value !== 'auto' && !Object.hasOwn(languages, value)) return
    mode = value as Mode
    try {
      if (mode === 'auto') browser?.localStorage.removeItem(storageKey)
      else browser?.localStorage.setItem(storageKey, mode)
    } catch { /* Keep the choice in memory for this instance. */ }
    notify()
  }
  return { language, mode: () => mode, subscribe, choose }
}

export type LanguageStore = ReturnType<typeof createLanguageStore>
export const LanguageContext = React.createContext<Language>('en')
export function useLanguage(store: LanguageStore) {
  return React.useSyncExternalStore(store.subscribe, store.language, store.language)
}
export function labels(lang: Language) {
  const t = (key: Key) => text(key, lang)
  const message = (value: string) => translateMessage(value, lang)
  const tagLabel = (value: string) => translateTag(value, lang)
  function errorLabel(value: string) {
    if (/^HTTP \d+$/.test(value)) return t('serviceError') + ' (' + value + ')'
    if (/^(Failed to fetch|fetch failed|Load failed|NetworkError.*)$/i.test(value)) return t('networkError')
    const translated = message(value)
    return translated === value && lang !== 'zh-CN' ? t('serviceError') + ' · ' + value : translated
  }
  const toneLabel = (key: string) => {
    if (key === 'all') return t('showAll')
    if (key === 'light' && lang === 'zh-CN') return '亮色'
    return tagLabel(key === 'light' ? '浅色' : '暗色')
  }
  return { lang, t, message, tagLabel, errorLabel, toneLabel }
}
export function useLabels() { return labels(React.useContext(LanguageContext)) }
export function errorText(err: unknown) { return err instanceof Error ? err.message : String(err) }
