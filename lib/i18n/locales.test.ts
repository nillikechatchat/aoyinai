import { describe, expect, it } from 'vitest'
import { DEFAULT_LOCALE, detectTextLocale, getLocale, isLocale, languageMatches, locales } from './locales'
import { translate } from './translations'

describe('regional languages', () => {
  it('defaults to US English and exposes five distinct regional options', () => {
    expect(DEFAULT_LOCALE).toBe('en-US')
    expect(locales.map(locale => locale.code)).toEqual(['en-US', 'en-GB', 'zh-CN', 'ja-JP', 'ko-KR'])
    expect(locales.every(locale => isLocale(locale.code))).toBe(true)
    expect(isLocale('fr-FR')).toBe(false)
    expect(getLocale('ja-JP').speechLocale).toBe('ja-JP')
  })

  it('requires an exact region when both the voice and target specify one', () => {
    expect(languageMatches('en-US', 'en-US')).toBe(true)
    expect(languageMatches('en-GB', 'en-GB')).toBe(true)
    expect(languageMatches('en-GB', 'en-US')).toBe(false)
    expect(languageMatches('en', 'en-US')).toBe(true)
    expect(languageMatches('zh_CN', 'zh-CN')).toBe(true)
  })

  it('detects the original language for speech fallback', () => {
    expect(detectTextLocale('English text')).toBe('en-US')
    expect(detectTextLocale('中文文本')).toBe('zh-CN')
    expect(detectTextLocale('日本語の文章')).toBe('ja-JP')
    expect(detectTextLocale('한국어 문장')).toBe('ko-KR')
  })

  it('provides every interface string in all four base languages', () => {
    for (const locale of ['en-US', 'en-GB', 'zh-CN', 'ja-JP', 'ko-KR'] as const) {
      expect(translate(locale, 'readAloud')).not.toBe('')
      expect(translate(locale, 'articlesCount', { count: 3 })).not.toContain('{{count}}')
    }
    expect(translate('en-GB', 'home')).toBe('Home')
    expect(translate('ja-JP', 'home')).toBe('ホーム')
    expect(translate('ko-KR', 'home')).toBe('홈')
  })
})
