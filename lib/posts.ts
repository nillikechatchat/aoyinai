import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeStringify from 'rehype-stringify'
import { extractTableOfContents } from './toc'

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
  draft: boolean
  content: string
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
        date: data.date || new Date().toISOString(),
        updated: data.updated,
        categories: data.categories || [],
        tags: data.tags || [],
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
    date: data.date || new Date().toISOString(),
    updated: data.updated,
    categories: data.categories || [],
    tags: data.tags || [],
    ...resolvePostImages(data.image, data.cover),
    draft: data.draft || false,
    content
  }
}

export async function markdownToHtml(markdown: string): Promise<string> {
  const headings = extractTableOfContents(markdown)
  const result = await remark()
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypePrettyCode, {
      theme: 'github-dark-dimmed',
      keepBackground: false,
      defaultLang: 'plaintext'
    })
    .use(rehypeStringify, { allowDangerousHtml: true })
    .process(markdown)
  let headingIndex = 0
  return result.toString().replace(/<h([23])>/g, (tag, level) => {
    const heading = headings[headingIndex]
    if (!heading || heading.level !== Number(level)) return tag
    headingIndex += 1
    return `<h${level} id="${heading.id}">`
  })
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
