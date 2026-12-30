'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { calculateReadingTime } from '@/lib/reading'
import { categoryMeta, getCategoryMeta } from '@/lib/categories'
import type { Post } from '@/lib/posts'
import { localizePosts } from '@/lib/post-localization'
import { useI18n } from '@/lib/i18n/provider'

const slugs = Object.keys(categoryMeta)
interface PostCardProps {
  post: Post
  index?: number
  featured?: boolean
  category?: string
}

export function PostCard({ post, featured = false, category = post.categories[0] }: PostCardProps) {
  const { locale, t, formatDate } = useI18n()
  const localized = localizePosts([post], locale)[0]
  const date = formatDate(post.date, { year: 'numeric', month: 'short', day: 'numeric' })
  const meta = getCategoryMeta(category, locale)
  const cover = Math.max(0, slugs.indexOf(category)) % 6 + 1

  return (
    <article>
      <Link href={`/blog/${post.id}`} prefetch={false} aria-label={localized.title}
        className={`post-card journal-entry${featured ? ' journal-feature' : ''}`}>
        <div className="journal-meta">
          <time dateTime={post.date}>{date}</time>
          {meta && <span style={{ color: meta.color }}>{meta.label}</span>}
        </div>
        <div className="journal-copy">
          {featured && <span className="journal-kicker">{t('latestBadge')}</span>}
          <h2 className="journal-title">{localized.title}</h2>
          {localized.description && <p>{localized.description}</p>}
          {featured && <span className="journal-open">{t('readArticle')} <ArrowUpRight size={17} aria-hidden="true" /></span>}
        </div>
        <span className="journal-duration">{t('minutesRead', { count: calculateReadingTime(localized.content) })}</span>
        {featured && <img className="journal-cover" src={`/images/sky-cover-${cover}.webp`} width={400} height={320} alt="" />}
      </Link>
    </article>
  )
}

export function JournalIndex({ posts, slug }: { posts: Post[]; slug?: string }) {
  const { locale, t } = useI18n()
  const meta = slug ? getCategoryMeta(slug, locale) : undefined
  return (
    <div className="journal">
      <header className="journal-head">
        <div>
          <h1>{meta?.label ?? t('allArticles')}</h1>
          <p>{meta?.desc ?? t('journalDescription')}</p>
        </div>
        <span className="journal-count">{t('articlesCount', { count: posts.length })}</span>
      </header>
      <nav className="journal-nav" aria-label={t('browseByColumn')}>
        <Link href="/blog" aria-current={!slug ? 'page' : undefined}>{t('allArticles')}</Link>
        {slugs.map((key) => (
          <Link key={key} href={`/categories/${key}`} prefetch={false} aria-current={slug === key ? 'page' : undefined}>
            {getCategoryMeta(key, locale).label}
          </Link>
        ))}
      </nav>
      {posts.length === 0 && <p className="journal-empty">{t('noArticles')}</p>}
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} category={slug} featured={index === 0} />
      ))}
    </div>
  )
}
