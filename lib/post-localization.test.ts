import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Post } from './posts'
import { getLocalizedPost, getPostSpeechLocale, getPostTranslation, getSpeechText, hasPostTranslation, loadPostTranslation } from './post-localization'

afterEach(() => vi.unstubAllGlobals())

const post: Post = {
  id: 'example',
  title: '中文标题',
  description: '中文摘要',
  date: '2026-12-30T00:00:00Z',
  categories: ['tutorials'],
  tags: ['AI'],
  draft: false,
  content: '## 中文正文\n\n一段 **中文** 内容。',
  translations: {
    'en-US': { title: 'English title', description: 'English summary', content: '## English body\n\nAn **English** paragraph.' },
    'ja-JP': { title: '日本語のタイトル', description: '日本語の要約', available: true },
  },
}

describe('post translations', () => {
  it('uses US English for both English variants and preserves the original', () => {
    expect(getLocalizedPost(post, 'en-US').title).toBe('English title')
    expect(getLocalizedPost(post, 'en-GB').title).toBe('English title')
    expect(getLocalizedPost(post, 'zh-CN').title).toBe('中文标题')
    expect(post.title).toBe('中文标题')
  })

  it('recognises external translation resources and falls back when missing', () => {
    expect(getPostTranslation(post, 'ja-JP')?.available).toBe(true)
    expect(hasPostTranslation(post, 'ja-JP')).toBe(true)
    expect(hasPostTranslation(post, 'ko-KR')).toBe(false)
    expect(getLocalizedPost(post, 'ko-KR').title).toBe('中文标题')
  })

  it('falls back to US English when a regional English resource is unavailable', () => {
    expect(getLocalizedPost({ ...post, translations: { 'en-US': post.translations?.['en-US'] } }, 'en-GB').title).toBe('English title')
  })

  it('keeps regional English metadata while loading the shared US English body', () => {
    const regional = {
      ...post,
      translations: {
        'en-US': { title: 'English title', description: 'English summary', available: true },
        'en-GB': { title: 'British title' },
      },
    }
    expect(getPostTranslation(regional, 'en-GB')).toMatchObject({
      title: 'British title',
      description: 'English summary',
      available: true,
    })
    expect(getPostSpeechLocale(regional, 'en-GB')).toBe('zh-CN')
    expect(getPostSpeechLocale(regional, 'ja-JP')).toBe('zh-CN')
  })

  it('uses the original speech language until a full body translation is available', () => {
    expect(getPostSpeechLocale(post, 'ja-JP')).toBe('zh-CN')
    expect(getPostSpeechLocale(post, 'ko-KR')).toBe('zh-CN')
    expect(getPostSpeechLocale(post, 'en-US')).toBe('en-US')
  })

  it('strips Markdown and code blocks before speech', () => {
    const speech = getSpeechText('## Heading\n\nA [link](https://example.com) and **bold** text.\n\n```python\nprint(1)\n```')
    expect(speech).toBe('Heading A link and bold text.')
    expect(speech).not.toContain('print')
  })

  it('loads the shared US English body for UK English', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ title: 'English title', description: 'English summary', content: 'English body' }),
    })
    vi.stubGlobal('fetch', fetchMock)
    const shared = {
      ...post,
      id: 'shared-english',
      translations: {
        'en-US': { title: 'English title', description: 'English summary', available: true },
        'en-GB': { title: 'British title' },
      },
    }
    await expect(loadPostTranslation(shared, 'en-GB')).resolves.toMatchObject({
      title: 'British title',
      description: 'English summary',
      content: 'English body',
    })
    expect(fetchMock).toHaveBeenCalledWith('/translations/en-US/shared-english.json')
  })

  it('does not request a body when only metadata exists', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const metadataOnly = { ...post, id: 'metadata-only', translations: { 'ja-JP': { title: '日本語', available: false } } }
    await expect(loadPostTranslation(metadataOnly, 'ja-JP')).resolves.toBeUndefined()
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
