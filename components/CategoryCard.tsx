'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getCategoryMeta } from '@/lib/categories'
import type { Post } from '@/lib/posts'
import { localizePosts } from '@/lib/post-localization'
import { useI18n } from '@/lib/i18n/provider'

interface CategoryCardProps {
  slug: string
  index?: number
  count: number
  latest?: Pick<Post, 'id' | 'title'>
}

export function CategoryCard({ slug, index = 0, count, latest }: CategoryCardProps) {
  const { locale, t } = useI18n()
  const meta = getCategoryMeta(slug, locale)
  const localizedLatest = latest ? localizePosts([latest as Post], locale)[0] : undefined

  return (
    <article className="journal-topic">
      <Link href={`/categories/${slug}`} className="category-card-item journal-topic-link" aria-label={meta.label}>
        <div className="journal-topic-heading">
          <span aria-hidden="true" style={{ color: meta.color }}>{String(index + 1).padStart(2, '0')}</span>
          <h2>{meta.label}</h2>
          <span>{t('articlesCount', { count })}</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </div>
        <p>{meta.desc}</p>
      </Link>
      {latest && (
        <Link className="journal-latest" href={`/blog/${latest.id}`} prefetch={false}>
          <span>{t('latest')}</span>
          <span>{localizedLatest?.title}</span>
        </Link>
      )}
    </article>
  )
}
