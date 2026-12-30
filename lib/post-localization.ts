import type { Post } from './posts'
import { detectTextLocale, type Locale } from './i18n/locales'

type PostTranslation = { title?: string; description?: string; content?: string }
const translationCache = new Map<string, Promise<PostTranslation>>()

export function getPostTranslation(post: Post, locale: string) {
  if (locale === 'zh-CN') return undefined
  const translations = post.translations
  const direct = translations?.[locale] ?? translations?.[locale.split('-')[0]]
  const fallback = locale.startsWith('en-') ? translations?.['en-US'] ?? translations?.en : undefined
  if (!direct && !fallback) return undefined
  if (direct && !fallback) return direct
  return {
    title: direct?.title || fallback?.title,
    description: direct?.description || fallback?.description,
    content: fallback?.content || direct?.content,
    available: direct?.available || fallback?.available,
  }
}

export async function loadPostTranslation(post: Post, locale: string) {
  if (locale === 'zh-CN') return undefined
  const inline = getPostTranslation(post, locale)
  if (inline?.content) return inline
  if (!inline?.available) return undefined
  const resourceLocale = locale.startsWith('en-') ? 'en-US' : locale
  const key = `${resourceLocale}/${post.id}`
  let request = translationCache.get(key)
  if (!request) {
    request = fetch(`/translations/${key}.json`)
      .then(response => {
        if (!response.ok) throw new Error(`Translation request failed: ${response.status}`)
        return response.json()
      })
      .catch(error => {
        translationCache.delete(key)
        throw error
      })
    translationCache.set(key, request)
  }
  return request.then(translation => ({
    ...translation,
    title: inline?.title || translation.title,
    description: inline?.description || translation.description,
    content: translation.content || inline?.content,
  }))
}

export function hasPostTranslation(post: Post, locale: string): boolean {
  const translation = getPostTranslation(post, locale)
  return locale === 'zh-CN' || Boolean(translation?.content || translation?.available)
}

export function getLocalizedPost(post: Post, locale: string): Post {
  if (locale === 'zh-CN') return post
  const translation = getPostTranslation(post, locale)
  return {
    ...post,
    title: translation?.title || post.title,
    description: translation?.description || post.description,
    content: translation?.content || post.content,
  }
}

export function getPostSpeechLocale(post: Post, locale: string): Locale {
  const resourceLocale = locale.startsWith('en-') ? 'en-US' : locale
  const translation = getPostTranslation(post, resourceLocale)
  return locale === 'zh-CN' || translation?.content ? locale as Locale : detectTextLocale(post.content)
}

export function getSpeechText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*_~`>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function localizePosts(posts: Post[], locale: string): Post[] {
  return posts.map(post => getLocalizedPost(post, locale))
}
