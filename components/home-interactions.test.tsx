import { renderToStaticMarkup } from 'react-dom/server'
import { createElement, type ComponentProps } from 'react'
import { vi } from 'vitest'
import { usePathname } from 'next/navigation'
import HomePage from '@/app/page'
import { getSortedPosts, type Post } from '@/lib/posts'
import { categoryMeta } from '@/lib/categories'
import { calculateReadingTime } from '@/lib/reading'
import { Header, SiteFonts } from './Header'
import { HomeEditorial } from './HomeEditorial'
import { CategoryCard } from './CategoryCard'
import { PostCard } from './PostCard'
import { FullPageSection } from './fullscreen/FullPageSection'
import { getHeroParallax } from '@/lib/home-motion'

vi.mock('next/navigation', () => ({ usePathname: vi.fn(() => '/') }))

declare const describe: (name: string, run: () => void) => void
declare const it: (name: string, run: () => void) => void
declare const expect: (actual: unknown) => {
  toBe: (expected: unknown) => void
  toEqual: (expected: unknown) => void
  toContain: (expected: string) => void
}

const post: Post = {
  id: 'motion-test',
  title: '空间反馈测试',
  description: '验证文章卡片的空间悬停配置。',
  date: '2026-07-31',
  categories: ['tutorials'],
  tags: [],
  draft: false,
  content: '测试正文',
}

describe('首页交互', () => {
  it('构建时从全部发布文章计算时长与标签，不向客户端传递正文', () => {
    const source = getSortedPosts()
    const { posts, categories, tagCount }: ComponentProps<typeof HomeEditorial> = HomePage().props
    expect(posts.map(p => p.id)).toEqual(source.map(p => p.id))
    expect(posts.map(p => p.minutes)).toEqual(source.map(p => calculateReadingTime(p.content)))
    expect(posts.some(p => 'content' in p)).toBe(false)
    expect(categories).toEqual(Object.keys(categoryMeta))
    expect(tagCount).toBe(new Set(source.flatMap(p => p.tags)).size)
    expect(posts.every((p, i) => p.tags.every(t => source[i].tags.includes(t)))).toBe(true)
  })

  it('首屏以最新五篇为序，后续从第六篇开始，所有栏目和站点入口可达', () => {
    const page = HomePage()
    const html = renderToStaticMarkup(page)
    const { posts, categories }: ComponentProps<typeof HomeEditorial> = page.props
    const links = Array.from(html.matchAll(/href="\/blog\/([^"]+)"/g), match => match[1])
    expect(links).toEqual(posts.slice(0, 5).map(p => p.id))
    expect(html).toContain('start="6"')
    expect(html).toContain('加载更多文章')
    expect(html).toContain('sky-steps-mobile.jpg')
    expect(html).toContain('sky-steps-world.jpg')
    for (const slug of categories) expect(html).toContain(`href="/categories/${slug}"`)
    for (const route of ['blog', 'search', 'stats', 'archives', 'tags', 'explore', 'rss.xml']) {
      expect(html).toContain(`href="/${route}"`)
    }
  })

  it('无文章时给出反馈，不展示加载按钮', () => {
    const html = renderToStaticMarkup(createElement(HomeEditorial, {
      posts: [], categories: Object.keys(categoryMeta), tagCount: 0,
    }))
    expect(html).toContain('暂无文章')
    expect(html.includes('加载更多文章')).toBe(false)
  })

  it('首页提供本机草稿和移动导航，其他路由仍使用原导航与字体', () => {
    const home = renderToStaticMarkup(createElement(Header))
    expect(home).toContain('aria-current="page"')
    expect(home).toContain('aria-controls="sky-nav"')
    expect(home).toContain('保存到本机')
    expect(home).toContain('仅保存于本浏览器')
    expect(renderToStaticMarkup(createElement(SiteFonts))).toBe('')
    vi.mocked(usePathname).mockReturnValueOnce('/blog')
    expect(renderToStaticMarkup(createElement(Header))).toContain('site-header')
    vi.mocked(usePathname).mockReturnValueOnce('/blog')
    expect(renderToStaticMarkup(createElement(SiteFonts))).toContain('fonts.googleapis.com/css2')
  })

  it('滚动视差将进度限制在首屏范围内', () => {
    expect(getHeroParallax(0)).toEqual({
      titleY: 0,
      titleOpacity: 1,
      subtitleY: 0,
      logoScale: 1,
      ctaY: 0,
    })
    expect(getHeroParallax(0.5).titleY).toBe(-60)
    expect(getHeroParallax(1).logoScale).toBe(0.9)
    expect(getHeroParallax(-1).ctaY).toBe(0)
  })

  it('分类和文章卡片保留可交互的链接语义', () => {
    const categoryHtml = renderToStaticMarkup(createElement(CategoryCard, { slug: 'tutorials', count: 2 }))
    const postHtml = renderToStaticMarkup(createElement(PostCard, { post }))

    expect(categoryHtml).toContain('category-card-item')
    expect(categoryHtml).toContain('/categories/tutorials')
    expect(postHtml).toContain('post-card')
    expect(postHtml).toContain('/blog/motion-test')
  })

  it('整屏区块保留滚动吸附所需的标记', () => {
    const html = renderToStaticMarkup(createElement(FullPageSection, { id: 'motion-section', children: '内容' }))

    expect(html).toContain('data-fullpage-section')
    expect(html).toContain('id="motion-section"')
  })
})
