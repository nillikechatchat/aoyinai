'use client'

import type { TableOfContentsItem } from '@/lib/toc'
import { useI18n } from '@/lib/i18n/provider'

interface TableOfContentsProps {
  items: TableOfContentsItem[]
}

export function TableOfContents({ items }: TableOfContentsProps) {
  const { t } = useI18n()
  if (!items.length) return null

  const links = (
    <ol>
      {items.map(item => (
        <li key={item.id} data-level={item.level}>
          <a href={'#' + item.id}>{item.title}</a>
        </li>
      ))}
    </ol>
  )

  return (
    <nav aria-label={t('toc')} className="reader-toc">
      <details>
        <summary>{t('toc')}</summary>
        {links}
      </details>
      <div className="reader-toc-rail">
        <p>{t('toc')}</p>
        {links}
      </div>
    </nav>
  )
}
