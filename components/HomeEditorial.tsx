'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Box, Clock3, Code2, Compass, Sprout, X } from 'lucide-react'
import { getCategoryMeta } from '@/lib/categories'
import type { Post } from '@/lib/posts'
import { SkyMotion } from './SkyMotion'
import { useI18n } from '@/lib/i18n/provider'

type HomePost = Pick<Post, 'id' | 'title' | 'description' | 'categories' | 'tags' | 'translations'> & {
  date: string
  minutes: number
  shortTitle?: string
  originalDescription?: string
}
interface HomeEditorialProps { posts: HomePost[]; categories: string[]; tagCount: number }

const HERO_COUNT = 5
const PAGE_SIZE = 6
const signs = [
  { slug: 'tutorials', icon: Code2, text: 'signTutorials' },
  { slug: 'market', icon: Box, text: 'signMarket' },
  { slug: 'inspiration', icon: Sprout, text: 'signInspiration' },
  { slug: 'events', icon: Compass, text: 'signEvents' },
] as const

/** 台阶封面按位置配图；短标题只用于展示，链接保留原文全名。 */
function ArticleStep({ post, index }: { post: HomePost; index: number }) {
  const { t, formatDate } = useI18n()
  const level = HERO_COUNT - index
  return (
    <li className="sky-step">
      <Link className="sky-face" href={`/blog/${post.id}`} prefetch={false} title={post.title} aria-label={post.title}>
        <span className="sky-index">
          <b aria-hidden="true"><span>{String(level).padStart(2, '0')}</span><span>{String(index + 1).padStart(2, '0')}</span></b>
          <time dateTime={post.date}>{formatDate(post.date, { year: 'numeric', month: 'short' })}</time>
        </span>
        <span className="sky-cover">
          <img src={`/images/sky-cover-${level}.webp`} width={400} height={320} alt="" />
        </span>
        <span className="sky-copy">
          <b>{post.shortTitle || post.title}</b>
          <small>{post.description}</small>
          <span className="sky-tags">{post.tags.map(tag => <i key={tag}>#{tag}</i>)}</span>
        </span>
        <span className="sky-minutes"><Clock3 size={15} aria-hidden="true" />{t('minutesRead', { count: post.minutes ?? 1 })}</span>
      </Link>
    </li>
  )
}

/** 首屏与下方列表共享同一份筛选结果，切换栏目时重置已追加的页数。 */
export function HomeEditorial({ posts, categories, tagCount }: HomeEditorialProps) {
  const { locale, t, formatDate } = useI18n()
  const localizedPosts = useMemo(() => posts.map(post => {
    const translation = locale === 'zh-CN' ? undefined : post.translations?.[locale]
      ?? (locale.startsWith('en-') ? post.translations?.['en-US'] : undefined)
      ?? post.translations?.[locale.split('-')[0]]
    const title = translation?.title || post.title
    const description = translation?.description || post.originalDescription || post.description
    const shortTags = post.tags.filter(tag => tag.length <= 12)
    return {
      ...post,
      title,
      description,
      shortTitle: title.split(/[：:｜]/, 1)[0],
      tags: (shortTags.length < 2 ? post.tags : shortTags).slice(0, 3),
    }
  }), [posts, locale])
  const hero = useRef<HTMLElement>(null)
  const firstNewLink = useRef<HTMLAnchorElement>(null)
  const [activeCategory, setActiveCategory] = useState('all')
  const [visibleCount, setVisibleCount] = useState(HERO_COUNT)
  const filteredPosts = useMemo(() => activeCategory === 'all'
    ? localizedPosts : localizedPosts.filter(post => post.categories.includes(activeCategory)), [activeCategory, localizedPosts])
  const selected = activeCategory === 'all' ? undefined : getCategoryMeta(activeCategory, locale).label

  // 新文章插在“加载更多”之前，让键盘用户能从第一篇新增文章开始阅读。
  useEffect(() => {
    if (visibleCount > HERO_COUNT) firstNewLink.current?.focus()
  }, [visibleCount])

  function chooseCategory(slug: string, returnToArticles = false) {
    setActiveCategory(activeCategory === slug ? 'all' : slug)
    setVisibleCount(HERO_COUNT)
    if (returnToArticles) {
      const stairs = hero.current?.querySelector<HTMLOListElement>('#home-articles')
      stairs?.focus({ preventScroll: true })
      stairs?.scrollIntoView({ block: 'center' })
    }
  }

  return (
    <div className="sky-home">
      <section className="sky-hero" ref={hero} aria-label="Hongjian Space">
        <div className="sky-world">
          <picture>
            <source media="(max-width: 999px)" srcSet="/images/sky-steps-mobile.jpg" width={900} height={1100} />
            <img src="/images/sky-steps-world.jpg" alt="" width={1536} height={1024} loading="eager" />
          </picture>
          <SkyMotion />
          <Link className="sky-gate" href="/about">
            <b>{t('myWriting')}</b><small>{t('rememberWhatYouSee')}</small><i aria-hidden="true" />
          </Link>
          <ol className="sky-stairs" id="home-articles" aria-label={t('latestArticles')} tabIndex={-1}>
            {filteredPosts.slice(0, HERO_COUNT).map((post, index) => (
              <ArticleStep key={`${activeCategory}:${post.id}`} post={post} index={index} />
            ))}
          </ol>
          {filteredPosts.length === 0 && <p className="sky-empty" role="status">{t('noArticles')}</p>}
        </div>
        <div className="sky-intro">
          <h1>{t('heroTitleLine1')}<br />{t('heroTitleLine2')}</h1>
          <p className="sky-lede">{t('heroLede')}</p>
          <dl className="sky-stats">
            <div><dt>{posts.length}</dt><dd>{t('articlesUnit')}</dd></div>
            <div><dt>{categories.length}</dt><dd>{t('columnsUnit')}</dd></div>
            <div><dt>{tagCount}</dt><dd>{t('tagsUnit')}</dd></div>
          </dl>
          <Link className="sky-button" href="/blog">{t('startReading')} <ArrowRight size={20} aria-hidden="true" /></Link>
          <p className="sky-verse">{t('heroVerse1')}<br />{t('heroVerse2')}<br />{t('heroVerse3')}</p>
        </div>
        <p className="sky-inscription">{t('inscription1')}<br />{t('inscription2')}</p>
        <aside className="sky-signs" aria-label={t('browseTopics')}>
          {signs.map(({ slug, icon: Icon, text }) => (
            <button type="button" className="sky-sign" key={slug} aria-pressed={activeCategory === slug}
              aria-controls="home-articles" onClick={() => chooseCategory(slug)}>
              <Icon aria-hidden="true" />
              <span><b>{getCategoryMeta(slug, locale).label}</b><small>{t(text)}</small></span>
            </button>
          ))}
          {selected && (
            <button type="button" className="sky-reset" aria-controls="home-articles" onClick={() => chooseCategory('all')}>
              {t('clearFilter')}: {selected}<X size={14} aria-hidden="true" />
            </button>
          )}
        </aside>
      </section>
      <section className="sky-library" aria-label={t('latestArticles')}>
        <h2>{t('continueReading')}</h2>
        <p role="status">
          {selected ?? t('allArticles')} · {visibleCount >= filteredPosts.length
            ? t('showingArticles', { count: filteredPosts.length })
            : t('showingOf', { shown: visibleCount, total: filteredPosts.length })}
        </p>
        <div className="sky-filters">
          <button type="button" aria-pressed={!selected} aria-controls="home-articles" onClick={() => chooseCategory('all', true)}>{t('allArticles')}</button>
          {categories.map(slug => (
            <span key={slug}>
              <button type="button" aria-pressed={activeCategory === slug} aria-controls="home-articles"
                onClick={() => chooseCategory(slug, true)}>{getCategoryMeta(slug, locale).label}</button>
              <Link href={`/categories/${slug}`} prefetch={false} aria-label={t('enterTopic', { topic: getCategoryMeta(slug, locale).label })}>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </span>
          ))}
        </div>
        <ol className="sky-more" id="sky-more" start={HERO_COUNT + 1}>
          {filteredPosts.slice(HERO_COUNT, visibleCount).map((post, index) => (
            <li key={post.id}>
              <Link href={`/blog/${post.id}`} prefetch={false}
                ref={index + HERO_COUNT === visibleCount - PAGE_SIZE ? firstNewLink : null}>
                <time dateTime={post.date}>{formatDate(post.date, { year: 'numeric', month: 'short', day: 'numeric' })}</time>
                <b>{post.title}</b>
                <small>{t('minutesRead', { count: post.minutes })}</small>
              </Link>
            </li>
          ))}
        </ol>
        {visibleCount < filteredPosts.length && (
          <button type="button" className="sky-button" aria-controls="sky-more" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>
            {t('loadMore')} <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
        <nav className="sky-links" aria-label={t('footerNav')}>
          <Link href="/blog">{t('allArticles')}</Link>
          <Link href="/search">{t('searchArticles')}</Link>
          <Link href="/explore">{t('exploreTitle')}</Link>
          <Link href="/stats">{t('stats')}</Link>
          <Link href="/archives">{t('archivesTitle')}</Link>
          <Link href="/tags">{t('tagsTitle')}</Link>
          <a href="/rss.xml">{t('rssSubscribe')}</a>
        </nav>
      </section>
    </div>
  )
}
