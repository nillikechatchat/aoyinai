'use client'

import Link from 'next/link'
import { useI18n } from '@/lib/i18n/provider'

export function NotFoundContent() {
  const { t } = useI18n()
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <span className="ink-gradient font-serif text-7xl font-bold">404</span>
      <p className="mt-4 font-serif text-lg text-ink-600 dark:text-ink-400">{t('notFoundTitle')}</p>
      <Link href="/" className="mt-6 inline-flex items-center gap-1.5 text-sm text-vermilion hover:underline">{t('backHome')}</Link>
    </div>
  )
}
