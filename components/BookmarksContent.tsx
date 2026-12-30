'use client'

import { useI18n } from '@/lib/i18n/provider'
import { bookmarks } from '@/lib/bookmarks'

export function BookmarksContent() {
  const { locale, t } = useI18n()
  const language = locale.startsWith('en') ? 'en-US' : locale
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <span className="seal text-lg px-4 py-2 mb-4 inline-block">{t('bookmarks')}</span>
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-ink-100 mb-3">{t('bookmarksTitle')}</h1>
        <p className="text-ink-500 dark:text-ink-600 max-w-xl mx-auto text-sm">{t('bookmarksIntro')}</p>
      </div>
      <hr className="mb-8 border-ink-100" />
      <div className="space-y-3">
        {bookmarks.map((bookmark, index) => {
          const title = bookmark.translations?.[language]?.title ?? bookmark.title
          const summary = bookmark.translations?.[language]?.summary ?? bookmark.summary
          const source = bookmark.translations?.[language]?.source ?? bookmark.source
          return (
            <a key={bookmark.url + index} href={bookmark.url.startsWith('http') ? bookmark.url : `https://${bookmark.url}`} target="_blank" rel="noopener noreferrer" className="card group block px-5 py-4 transition-all hover:border-vermilion/40 h-full">
              <div className="flex items-start gap-3">
                <span className="mt-1 text-xs text-ink-400 dark:text-ink-600 w-6 text-right shrink-0 font-mono">{String(index + 1).padStart(2, '0')}</span>
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-medium text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors mb-1 leading-snug">{title}</h2>
                  <p className="text-xs text-ink-500 dark:text-ink-600 leading-relaxed line-clamp-2 mb-2">{summary}</p>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] text-ink-400 dark:text-ink-700">{source}</span>
                    {bookmark.tags.map(tag => <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400 dark:text-ink-600">{tag}</span>)}
                  </div>
                </div>
              </div>
            </a>
          )
        })}
      </div>
      <hr className="mb-8 mt-10 border-ink-100" />
      <div className="text-center">
        <p className="text-xs text-ink-400 dark:text-ink-600">{t('bookmarksCount', { count: bookmarks.length })}</p>
      </div>
    </div>
  )
}
