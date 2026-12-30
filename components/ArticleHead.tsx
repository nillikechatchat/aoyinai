'use client'

import { Calendar, Clock, Eye } from 'lucide-react'
import { useI18n } from '@/lib/i18n/provider'
import { getLocalizedPost, loadPostTranslation } from '@/lib/post-localization'
import { useEffect, useState } from 'react'
import { calculateReadingTime } from '@/lib/reading'
import type { Post } from '@/lib/posts'

export function ArticleHead({ post }: { post: Post }) {
  const { locale, t, formatDate } = useI18n()
  const inline = getLocalizedPost(post, locale)
  const [loaded, setLoaded] = useState<{ locale: string; value?: { title?: string; description?: string } }>()
  const translation = loaded?.locale === locale ? loaded.value : undefined
  useEffect(() => {
    let current = true
    loadPostTranslation(post, locale).then(value => {
      if (current) setLoaded({ locale, value })
    }).catch(() => {})
    return () => { current = false }
  }, [locale, post])
  const localized = { ...inline, ...translation }
  return (
    <header className="reader-head">
      <h1>{localized.title}</h1>
      {localized.description && <p>{localized.description}</p>}
      <div className="reader-meta">
        <time dateTime={post.date}>
          <Calendar size={15} aria-hidden="true" />{formatDate(post.date)}
        </time>
        <span><Clock size={15} aria-hidden="true" />{t('minutesRead', { count: calculateReadingTime(localized.content) })}</span>
        <span id="busuanzi_container_page_pv">
          <Eye size={16} aria-hidden="true" />
          <span><span id="busuanzi_value_page_pv" /> {t('views')}</span>
        </span>
      </div>
    </header>
  )
}
