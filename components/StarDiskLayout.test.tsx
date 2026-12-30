import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { StarDiskLayout } from './StarDiskLayout'
import { I18nProvider } from '@/lib/i18n/provider'

declare const describe: (name: string, run: () => void) => void
declare const it: (name: string, run: () => void) => void
declare const expect: (actual: unknown) => {
  toBe: (expected: unknown) => void
  toContain: (expected: string) => void
}

const items = Array.from({ length: 8 }, (_, index) => ({
  slug: ['tutorials', 'inspiration', 'market', 'majors', 'events', 'hackathons', 'cloud-deals', 't-agent'][index],
  count: index + 1,
}))

describe('主题星盘', () => {
  const html = renderToStaticMarkup(createElement(I18nProvider, { children: createElement(StarDiskLayout, { items }) }))

  it('轮播渲染八个主题分类卡片', () => {
    expect((html.match(/star-carousel-slide/g) ?? []).length).toBe(8)
    expect(html).toContain('Explore topics')
  })

  it('轮播提供前后切换与位置指示器', () => {
    expect(html).toContain('Previous topic')
    expect(html).toContain('Next topic')
    expect(html).toContain('Carousel position')
  })

  it('每个分类卡片保留可跳转链接', () => {
    for (const item of items) {
      expect(html).toContain(`/categories/${item.slug}`)
    }
  })
})
