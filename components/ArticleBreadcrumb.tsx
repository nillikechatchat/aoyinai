'use client'

import Link from 'next/link'
import { getCategoryMeta } from '@/lib/categories'
import { useI18n } from '@/lib/i18n/provider'

export function ArticleBreadcrumb({ categories }: { categories: string[] }) {
  const { locale, t } = useI18n()
  return (
    <nav className="reader-path" aria-label={t('breadcrumb')}>
      <Link href="/">{t('home')}</Link>
      <span aria-hidden="true">/</span>
      <Link href="/blog" aria-label={t('backToList')}>{t('articles')}</Link>
      {categories.map(category => (
        <span key={category}>
          <span aria-hidden="true">/</span>
          <Link href={`/categories/${category}`} style={{ color: getCategoryMeta(category, locale).color }}>
            {getCategoryMeta(category, locale).label}
          </Link>
        </span>
      ))}
    </nav>
  )
}
