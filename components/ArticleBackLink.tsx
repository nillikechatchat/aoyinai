'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'

export function ArticleBackLink() {
  const { t } = useI18n()
  return <Link href="/blog" className="reader-back"><ArrowLeft size={16} aria-hidden="true" />{t('backToList')}</Link>
}
