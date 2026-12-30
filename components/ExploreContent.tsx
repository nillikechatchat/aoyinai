'use client'

import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CategoryCard } from '@/components/CategoryCard'
import { categoryMeta } from '@/lib/categories'
import type { Post } from '@/lib/posts'
import { useI18n } from '@/lib/i18n/provider'

export function ExploreContent({ posts }: { posts: Post[] }) {
  const { t } = useI18n()
  const topics = new Map<string, { count: number; latest: Pick<Post, 'id' | 'title'> }>()
  for (const { id, title, categories } of posts) {
    for (const slug of new Set(categories)) {
      const topic = topics.get(slug)
      if (topic) topic.count++
      else topics.set(slug, { count: 1, latest: { id, title } })
    }
  }

  return (
    <div className="journal">
      <header className="journal-head">
        <div>
          <h1>{t('exploreTitle')}</h1>
          <p>{t('exploreDescription')}</p>
        </div>
        <Link href="/blog" className="journal-all">{t('allArticles')} <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </header>
      <div className="journal-topics">
        {Object.keys(categoryMeta).map((slug, index) => (
          <CategoryCard key={slug} slug={slug} index={index} count={topics.get(slug)?.count ?? 0} latest={topics.get(slug)?.latest} />
        ))}
      </div>
    </div>
  )
}
