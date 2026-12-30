'use client'

import Link from 'next/link'
import { Tag } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'

export function ArticleTags({ tags }: { tags: string[] }) {
  const { t } = useI18n()
  if (!tags.length) return null
  return (
    <nav className="reader-tags" aria-label={t('articleTags')}>
      <Tag size={16} aria-hidden="true" />
      {tags.map(tag => <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} prefetch={false}>{tag}</Link>)}
    </nav>
  )
}
