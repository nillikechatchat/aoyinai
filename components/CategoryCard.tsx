import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { categoryMeta } from '@/lib/categories'
import type { Post } from '@/lib/posts'

interface CategoryCardProps {
  slug: string
  index?: number
  count: number
  latest?: Pick<Post, 'id' | 'title'>
}

export function CategoryCard({ slug, index = 0, count, latest }: CategoryCardProps) {
  const meta = categoryMeta[slug]
  if (!meta) return null

  return (
    <article className="journal-topic">
      <Link href={`/categories/${slug}`} className="category-card-item journal-topic-link" aria-label={meta.label}>
        <div className="journal-topic-heading">
          <span aria-hidden="true" style={{ color: meta.color }}>{String(index + 1).padStart(2, '0')}</span>
          <h2>{meta.label}</h2>
          <span>{count} 篇文章</span>
          <ArrowUpRight size={18} aria-hidden="true" />
        </div>
        <p>{meta.desc}</p>
      </Link>
      {latest && (
        <Link className="journal-latest" href={`/blog/${latest.id}`} prefetch={false}>
          <span>最新</span>
          <span>{latest.title}</span>
        </Link>
      )}
    </article>
  )
}
