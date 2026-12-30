'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n/provider'

export function TagsContent({ tags }: { tags: string[] }) {
  const { t } = useI18n()
  return (
    <div className="content-page mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-ink-900 dark:text-ink-100">{t('tagsTitle')}</h1>
        <p className="mt-1 text-sm text-ink-500 dark:text-ink-600">{t('tagCount', { count: tags.length })}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {tags.map(tag => (
          <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} className="card inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-ink-600 transition-colors hover:border-vermilion/30 hover:text-vermilion dark:text-ink-400">#{tag}</Link>
        ))}
      </div>
    </div>
  )
}
