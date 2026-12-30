import hans from './locales/zh-cn.json'
import hant from './locales/zh-tw.json'
import en from './locales/en.json'

export type Locale = 'hans' | 'hant' | 'en'
export type MessageKey = keyof typeof hans

const messages: Record<Locale, Record<MessageKey, string>> = { hans, hant, en }
const lang = window.navigator.language?.toLowerCase() || ''
export const preferTraditional = lang.includes('hant') || lang.includes('tw') || lang.includes('hk')
export const preferZhuyin = lang.includes('tw')
export const preferEnglish = lang.startsWith('en')

export const locale = useStorage<Locale>('handle-locale', preferEnglish ? 'en' : preferTraditional ? 'hant' : 'hans')

export const htmlLang = computed(() => ({
  hans: 'zh-CN',
  hant: 'zh-TW',
  en: 'en',
}[locale.value]))

export function t(key: MessageKey, ...args: any[]): string {
  const str = messages[locale.value][key] || hans[key]
  return str.replace(/\{(\d+)\}/g, (_, i) => args[i])
}
