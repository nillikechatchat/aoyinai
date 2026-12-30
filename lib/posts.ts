import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { extractTableOfContents } from './toc'
import { getPostTranslation } from './post-localization'

export { markdownToHtml } from './markdown'
export { getLocalizedPost, localizePosts } from './post-localization'

const postsDirectory = path.join(process.cwd(), 'content/posts')

export interface Post {
  id: string
  title: string
  description: string
  date: string
  updated?: string
  categories: string[]
  tags: string[]
  image?: string
  cover?: { image?: string; alt?: string }
  translations?: Partial<Record<string, { title?: string; description?: string; content?: string; available?: boolean }>>
  draft: boolean
  content: string
}

type LocalizedPost = Partial<Record<string, { title?: string; description?: string; content?: string; available?: boolean }>>

function getPostTranslations(data: Record<string, unknown>): Post['translations'] {
  const translations: LocalizedPost = {}
  for (const [locale, value] of Object.entries(data.translations ?? {})) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) continue
    const translation = value as Record<string, unknown>
    translations[locale] = {
      title: typeof translation.title === 'string' ? translation.title : undefined,
      description: typeof translation.description === 'string' ? translation.description : undefined,
      content: typeof translation.content === 'string' ? translation.content : undefined,
      available: translation.available === true,
    }
  }
  return Object.keys(translations).length ? translations : undefined
}

function normalizeDate(value: unknown): string {
  if (typeof value === 'string') return value
  if (value instanceof Date) return value.toISOString()
  return new Date().toISOString()
}

function availableImage(src?: string) {
  if (!src || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(src)) return src
  const file = src.split(/[?#]/, 1)[0]
  return fs.existsSync(path.join(process.cwd(), 'public', file)) ? src : undefined
}

function resolvePostImages(image?: string, cover?: Post['cover']) {
  const main = availableImage(image)
  const featured = cover?.image === image ? main : availableImage(cover?.image)
  const fallback = '/images/sky-cover-6.webp'
  return {
    image: image && !main ? featured || fallback : image,
    cover: cover?.image && !featured ? { ...cover, image: main || fallback } : cover,
  }
}

export function getSortedPosts(): Post[] {
  if (!fs.existsSync(postsDirectory)) return []
  const fileNames = fs.readdirSync(postsDirectory)
  return fileNames
    .filter((name) => name.endsWith('.md'))
    .map((fileName) => {
      const id = fileName.replace(/\.md$/, '')
      const fullPath = path.join(postsDirectory, fileName)
      const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'))
      return {
        id,
        title: data.title || '',
        description: data.description || '',
        date: normalizeDate(data.date),
        updated: data.updated ? normalizeDate(data.updated) : undefined,
        categories: data.categories || [],
        tags: data.tags || [],
        translations: getPostTranslations(data),
        ...resolvePostImages(data.image, data.cover),
        draft: data.draft || false,
        content
      }
    })
    .filter((post) => !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostById(id: string): Post | null {
  const fullPath = path.join(postsDirectory, `${id}.md`)
  if (!fs.existsSync(fullPath)) return null
  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'))
  return {
    id,
    title: data.title || '',
    description: data.description || '',
    date: normalizeDate(data.date),
    updated: data.updated ? normalizeDate(data.updated) : undefined,
    categories: data.categories || [],
    tags: data.tags || [],
    translations: getPostTranslations(data),
    ...resolvePostImages(data.image, data.cover),
    draft: data.draft || false,
    content
  }
}

export function getPostForLocale(post: Post, locale: string): Post {
  if (locale === 'zh-CN') return post
  const translation = getPostTranslation(post, locale)
  if (!translation) return post
  if (translation.content) return { ...post, ...translation }
  if (!translation.available) return { ...post, title: translation.title || post.title, description: translation.description || post.description }
  const resourceLocale = locale.startsWith('en-') ? 'en-US' : locale
  const file = path.join(process.cwd(), 'public', 'translations', resourceLocale, `${post.id}.json`)
  if (!fs.existsSync(file)) {
    return { ...post, title: translation.title || post.title, description: translation.description || post.description }
  }
  try {
    const translated = JSON.parse(fs.readFileSync(file, 'utf8')) as { title?: string; description?: string; content?: string }
    return { ...post, ...translated }
  } catch {
    return post
  }
}

export function getAllCategories(): string[] {
  const set = new Set<string>()
  getSortedPosts().forEach((p) => p.categories.forEach((c) => set.add(c)))
  return Array.from(set)
}

export function getAllTags(): string[] {
  const set = new Set<string>()
  getSortedPosts().forEach((p) => p.tags.forEach((t) => set.add(t)))
  return Array.from(set)
}

export function getPostsByCategory(category: string): Post[] {
  return getSortedPosts().filter((p) => p.categories.includes(category))
}

export function getPostsByTag(tag: string): Post[] {
  return getSortedPosts().filter((p) => p.tags.includes(tag))
}

export function getPostsByYear(): Record<string, Post[]> {
  const publishYear = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
  })
  const byYear: Record<string, Post[]> = {}
  getSortedPosts().forEach((p) => {
    const y = publishYear.format(new Date(p.date))
    if (!byYear[y]) byYear[y] = []
    byYear[y].push(p)
  })
  return byYear
}
