export const locales = [
  {
    code: 'en-US',
    label: 'English (US)',
    shortLabel: 'EN',
    country: 'US',
    speechLocale: 'en-US',
  },
  {
    code: 'en-GB',
    label: 'English (UK)',
    shortLabel: 'EN',
    country: 'GB',
    speechLocale: 'en-GB',
  },
  {
    code: 'zh-CN',
    label: '简体中文',
    shortLabel: '中',
    country: 'CN',
    speechLocale: 'zh-CN',
  },
  {
    code: 'ja-JP',
    label: '日本語',
    shortLabel: '日',
    country: 'JP',
    speechLocale: 'ja-JP',
  },
  {
    code: 'ko-KR',
    label: '한국어',
    shortLabel: '한',
    country: 'KR',
    speechLocale: 'ko-KR',
  },
] as const

export type Locale = (typeof locales)[number]['code']

export const DEFAULT_LOCALE: Locale = 'en-US'
export const LOCALE_STORAGE_KEY = 'hongjian:locale:v1'

export function isLocale(value: string | null | undefined): value is Locale {
  return locales.some(locale => locale.code === value)
}

export function getLocale(code: Locale) {
  return locales.find(locale => locale.code === code) ?? locales[0]
}

export function normalizeLanguageTag(value: string): string {
  return value.replace(/_/g, '-').toLowerCase()
}

export function languageMatches(voiceLocale: string, locale: Locale): boolean {
  const voice = normalizeLanguageTag(voiceLocale)
  const target = normalizeLanguageTag(locale)
  if (voice === target) return true
  const voiceParts = voice.split('-')
  const targetParts = target.split('-')
  return voiceParts[0] === targetParts[0]
    && (voiceParts.length === 1 || targetParts.length === 1)
}

export function detectTextLocale(text: string): Locale {
  if (/[\uac00-\ud7af]/.test(text)) return 'ko-KR'
  if (/[\u3040-\u30ff]/.test(text)) return 'ja-JP'
  if (/[\u3400-\u9fff]/.test(text)) return 'zh-CN'
  return 'en-US'
}
