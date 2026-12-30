'use client'

import Link from 'next/link'
import type { Post } from '@/lib/posts'
import { PostCard } from '@/components/PostCard'
import { useI18n } from '@/lib/i18n/provider'

export function TagDetailContent({ tag, posts }: { tag: string; posts: Post[] }) {
  const { t } = useI18n()
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-900 dark:text-ink-100">#{tag}</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-600">{t('tagPostsCount', { count: posts.length })}</p>
      </div>
      <Link href="/tags" className="mb-6 inline-block text-xs text-ink-500 hover:text-vermilion dark:text-ink-600">← {t('backToTags')}</Link>
      <div>{posts.map((post, index) => <PostCard key={post.id} post={post} index={index} />)}</div>
    </div>
  )
}
