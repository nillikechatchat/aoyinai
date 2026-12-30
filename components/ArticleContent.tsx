'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useI18n } from '@/lib/i18n/provider'
import type { Post } from '@/lib/posts'
import { getLocalizedPost, hasPostTranslation, loadPostTranslation } from '@/lib/post-localization'
import { extractTableOfContents } from '@/lib/toc'
import { TableOfContents } from './TableOfContents'

export interface RenderedArticle {
  locale: string
  html: string
  toc: ReturnType<typeof extractTableOfContents>
}

export function ArticleContent({ post, initial }: { post: Post; initial: RenderedArticle[] }) {
  const { locale, t } = useI18n()
  const [remoteTranslations, setRemoteTranslations] = useState<Record<string, { title?: string; description?: string; content?: string }>>({})
  const remoteTranslation = remoteTranslations[locale]
  const localized = useMemo(() => getLocalizedPost(post, locale), [locale, post])
  const [cache, setCache] = useState<Record<string, RenderedArticle>>(() =>
    Object.fromEntries(initial.map(item => [item.locale, item])),
  )
  const [translationFailed, setTranslationFailed] = useState<Record<string, boolean>>({})
  const resourceLocale = locale.startsWith('en-') ? 'en-US' : locale
  const translationPending = !['en-US', 'zh-CN'].includes(resourceLocale) && hasPostTranslation(post, resourceLocale)
    && !remoteTranslation?.content && !translationFailed[locale]
  const container = useRef<HTMLDivElement>(null)
  const fallbackHtml = useMemo(() => {
    const paragraphs = localized.content.split(/\n{2,}/).filter(Boolean)
    return paragraphs.map(paragraph => `<p>${paragraph
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/^#{1,6}\s+(.+)$/gm, '<strong>$1</strong>')
      .replace(/\n/g, '<br />')}</p>`).join('')
  }, [localized.content])

  useEffect(() => {
    if (['en-US', 'zh-CN'].includes(resourceLocale)) return
    let current = true
    setTranslationFailed(previous => previous[locale] ? { ...previous, [locale]: false } : previous)
    loadPostTranslation(post, locale).then(translation => {
      if (!current) return
      if (translation?.content) {
        setRemoteTranslations(previous => ({ ...previous, [locale]: translation }))
        setCache(previous => {
          const next = { ...previous }
          delete next[locale]
          return next
        })
      }
    }).catch(() => {
      if (current) setTranslationFailed(previous => ({ ...previous, [locale]: true }))
    })
    return () => { current = false }
  }, [locale, post, resourceLocale])

  useEffect(() => {
    if (translationPending) return
    if (cache[locale] && (resourceLocale === 'zh-CN' || !hasPostTranslation(post, resourceLocale)
      || remoteTranslation?.content || translationFailed[locale])) return
    if (locale.startsWith('en-') && cache[resourceLocale]) return
    let current = true
    const content = remoteTranslation?.content || localized.content
    import('@/lib/markdown').then(({ markdownToHtml }) => markdownToHtml(content)).then(html => {
      if (current) setCache(previous => ({ ...previous, [locale]: { locale, html, toc: extractTableOfContents(content) } }))
    }).catch(() => {
      if (current) setCache(previous => ({ ...previous, [locale]: { locale, html: fallbackHtml, toc: [] } }))
    })
    return () => { current = false }
  }, [locale, localized.content, remoteTranslation, translationPending, translationFailed, cache, fallbackHtml, post, resourceLocale])

  const rendered = cache[locale] ?? (locale.startsWith('en-') ? cache[resourceLocale] : undefined)
  const ready = Boolean(rendered)
  const showingOriginal = locale !== 'zh-CN' && !remoteTranslation?.content
    && localized.content === post.content && (!hasPostTranslation(post, resourceLocale) || translationFailed[locale])
  const toc = rendered?.toc ?? extractTableOfContents(localized.content)
  const hasMarkdown = /(^|\n)#{1,6}\s|```|^\s*[-*+]\s|^\s*\d+\.\s|^>/.test(localized.content)

  useEffect(() => {
    if (!ready || !container.current) return
    const headings = container.current.querySelectorAll<HTMLHeadingElement>('h2[id], h3[id]')
    headings.forEach(heading => {
      heading.tabIndex = -1
    })
  }, [ready, locale])

  return (
    <>
      <TableOfContents items={toc} />
      <div
        id="article-body"
        aria-busy={!ready}
      >
        <div
          ref={container}
          className={`prose article-content${ready ? '' : hasMarkdown ? ' prose-plain' : ''}`}
          dangerouslySetInnerHTML={{ __html: ready ? rendered.html : translationPending ? '' : fallbackHtml }}
        />
      </div>
      {!ready && (translationPending || hasMarkdown) && <p className="article-loading" role="status">{t('loadingContent')}</p>}
      {showingOriginal && <p className="article-loading" role="status">{t('contentOriginalFallback')}</p>}
    </>
  )
}
