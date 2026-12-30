'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useI18n } from '@/lib/i18n/provider'
import {
  competitionDataVerifiedAt,
  competitionRecords,
  getActiveCompetitions,
  getArchivedCompetitions,
  getTimelineItems,
  getTotalPrize,
  localizeCompetition,
  localizeCompetitionText,
  localizeTimelineItem,
  type CompetitionTimelineItem,
  type ResolvedCompetition,
} from '@/lib/competitions'

const statusColors: Record<string, string> = {
  报名中: '#2e8b57',
  报名截止: '#8c7044',
  待核验: '#b8860b',
  已截止: '#8c7044',
  已结束: '#8c7044',
}

function Timeline({ items }: { items: CompetitionTimelineItem[] }) {
  const { locale, t } = useI18n()
  return (
    <section aria-labelledby="timeline-heading">
      <h2 id="timeline-heading" className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2">
        {t('keyTimeline')}
      </h2>
      <div className="bamboo-timeline relative pl-6 sm:pl-8">
        {items.map((item) => {
          const color = item.type === 'deadline' ? '#c53d43' : item.type === 'result' ? '#b8860b' : item.type === 'final' ? '#2e8b57' : '#8c7044'

          return (
            <div key={item.id} className="relative mb-5 last:mb-0">
              <span
                className="absolute -left-[9px] top-1.5 h-3 w-3 rounded-full border-2 bg-rice dark:bg-ink-950"
                style={{ borderColor: color }}
              />
              <Link href={`#competition-${item.competitionId}`} className="block group">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-ink-400 dark:text-ink-600 w-16 shrink-0">{item.date}</span>
                  <span className="text-sm text-ink-700 dark:text-ink-300 group-hover:text-vermilion">{localizeTimelineItem(item, locale).label}</span>
                  <span
                    className="text-[9px] px-1.5 py-0.5 rounded-full font-medium"
                    style={{ background: `${color}15`, color }}
                  >
                    {item.type === 'deadline' ? t('timelineDeadline') : item.type === 'result' ? t('timelineResult') : item.type === 'final' ? t('timelineFinal') : t('timelineAward')}
                  </span>
                </div>
              </Link>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export function CompetitionTable({ competitions }: { competitions: ResolvedCompetition[] }) {
  const { locale, t, formatDate } = useI18n()
  return (
    <div className="overflow-x-auto">
      <table className="ledger-table w-full text-sm">
        <thead>
          <tr className="border-b border-ink-200/30 dark:border-ink-800/30">
            <th className="text-left py-2 pr-3 font-medium text-ink-600 dark:text-ink-400">{t('competitionName')}</th>
            <th className="text-left py-2 pr-3 font-medium text-ink-600 dark:text-ink-400">{t('track')}</th>
            <th className="text-right py-2 pr-3 font-medium text-ink-600 dark:text-ink-400">{t('prize')}</th>
            <th className="text-center py-2 pr-3 font-medium text-ink-600 dark:text-ink-400">{t('deadlineType')}</th>
            <th className="text-center py-2 pr-3 font-medium text-ink-600 dark:text-ink-400">{t('deadlineDate')}</th>
            <th className="text-center py-2 font-medium text-ink-600 dark:text-ink-400">{t('status')}</th>
          </tr>
        </thead>
        <tbody>
          {competitions.map((source) => {
            const competition = localizeCompetition(source, locale)
            const color = statusColors[source.status] ?? '#8c7044'

            return (
              <tr key={competition.id} id={`competition-${competition.id}`} className="border-b border-ink-100/30 align-top dark:border-ink-900/30">
                <td className="py-2.5 pr-3 text-ink-800 dark:text-ink-200 font-medium">
                  <a href={competition.sourceUrl} target="_blank" rel="noreferrer" className="hover:text-vermilion hover:underline">
                    {competition.name}
                  </a>
                  <div className="mt-1 text-[10px] font-normal text-ink-400">{t('updatedAt', { date: formatDate(competition.lastUpdatedAt) })}</div>
                  {competition.changes.length > 0 && (
                    <details className="mt-2 text-xs font-normal text-ink-500 dark:text-ink-500">
                      <summary className="cursor-pointer hover:text-vermilion">{t('changeRecords', { count: competition.changes.length })}</summary>
                      <ul className="mt-2 space-y-2 border-l border-ink-200/50 pl-3 dark:border-ink-700/50">
                        {[...competition.changes].sort((left, right) => right.date.localeCompare(left.date)).map((change) => (
                          <li key={`${competition.id}-${change.date}-${change.summary}`}>
                            <span>{formatDate(change.date)}：{change.summary}</span>
                            <a href={change.sourceUrl} target="_blank" rel="noreferrer" className="ml-1 text-vermilion hover:underline">{t('source')}</a>
                          </li>
                        ))}
                      </ul>
                    </details>
                  )}
                </td>
                <td className="py-2.5 pr-3 text-ink-500 dark:text-ink-600">{competition.category}</td>
                <td className="py-2.5 pr-3 text-right text-ink-600 dark:text-ink-400">{competition.prize === null ? competition.prizeUnit : `${competition.prize}${competition.prizeUnit}`}</td>
                <td className="py-2.5 pr-3 text-center text-ink-500 dark:text-ink-600">{competition.deadlineType}</td>
                <td className="py-2.5 pr-3 text-center text-ink-500 dark:text-ink-600">{competition.deadlineLabel}</td>
                <td className="py-2.5 text-center">
                  <span className="text-[10px] px-2 py-0.5 font-medium tracking-[0.12em]" style={{ background: `${color}15`, color, border: `1px solid ${color}55` }}>
                    {competition.status}
                  </span>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default function StatsPageContent() {
  const { locale, t, formatDate } = useI18n()
  const language = locale.startsWith('en') ? 'en-US' : locale
  const [asOf, setAsOf] = useState(competitionDataVerifiedAt)

  useEffect(() => {
    setAsOf(new Date().toISOString().slice(0, 10))
  }, [])

  const activeCompetitions = getActiveCompetitions(asOf)
  const archivedCompetitions = getArchivedCompetitions(asOf)
  const timelineItems = getTimelineItems(competitionRecords, asOf)
  const prizeData = activeCompetitions.filter((competition): competition is ResolvedCompetition & { prize: number } => competition.prize !== null && competition.prize > 0).sort((left, right) => right.prize - left.prize)
  const maxPrize = Math.max(...prizeData.map((competition) => competition.prize), 1)
  const categoryCounts = activeCompetitions.reduce<Record<string, number>>((counts, competition) => {
    counts[competition.category] = (counts[competition.category] ?? 0) + 1
    return counts
  }, {})

  return (
    <div className="content-page mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="mb-10 border-b border-ink-100 pb-8">
        <p className="page-kicker mb-3">{t('statsKicker')}</p>
        <h1 className="font-serif text-3xl font-semibold tracking-tight text-ink-900 mb-3">{t('statsTitle')}</h1>
        <p className="text-ink-500 max-w-xl text-sm">{t('statsVerified', { date: formatDate(competitionDataVerifiedAt), count: activeCompetitions.length })}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 mb-10">
        {[
          { value: activeCompetitions.length, label: t('statsOpen') },
          { value: `${getTotalPrize(activeCompetitions).toLocaleString(locale)}${language === 'zh-CN' ? '万' : ' × CNY 10,000'}`, label: t('statsPrize') },
          { value: Object.keys(categoryCounts).length, label: t('statsTracks') },
          { value: formatDate(competitionDataVerifiedAt), label: t('statsLastVerified') },
        ].map((item) => (
          <div key={item.label} className="stat-tile text-center">
            <div className="font-serif text-2xl font-bold text-vermilion">{item.value}</div>
            <div className="text-[11px] text-ink-500 dark:text-ink-600 mt-1">{item.label}</div>
          </div>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <main className="lg:col-span-8">
          <section className="mb-12">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-ink-800 mb-6">{t('prizeComparison')}</h2>
            <div className="space-y-3">
              {prizeData.map((competition) => (
                <div key={competition.id} className="flex items-center gap-3">
                  <div className="w-32 text-right text-xs text-ink-600 dark:text-ink-400 shrink-0 truncate">{competition.name}</div>
                  <div className="prize-ink-bar flex-1 relative">
                    <div className="absolute inset-y-0 left-0 rounded flex items-center" style={{ width: `${(competition.prize / maxPrize) * 100}%`, background: `linear-gradient(90deg, ${competition.color}cc, ${competition.color})`, minWidth: '48px' }}>
                      <span className="px-2 text-[11px] font-medium text-white whitespace-nowrap">{competition.prize}{competition.prizeUnit}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-12">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-ink-800 mb-6">{t('trackDistribution')}</h2>
            <div className="flex flex-wrap gap-2">
              {Object.entries(categoryCounts).sort((left, right) => right[1] - left[1]).map(([category, count]) => (
                <div key={category} className="card px-3 py-2 flex items-center gap-2">
                  <span className="font-medium text-sm text-ink-800 dark:text-ink-200">{localizeCompetitionText(category, locale, 'category')}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-vermilion/10 text-vermilion font-medium">{count}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="lg:hidden mb-12"><Timeline items={timelineItems} /></div>

          <section className="mb-12">
            <h2 className="font-serif text-xl font-semibold tracking-tight text-ink-800 mb-6">{t('currentCompetitions')}</h2>
            <CompetitionTable competitions={activeCompetitions} />
          </section>

          <details className="card p-5 mb-12">
            <summary className="cursor-pointer font-serif text-xl font-bold text-ink-800 dark:text-ink-200">{t('archivedCompetitions', { count: archivedCompetitions.length })}</summary>
            <div className="mt-6"><CompetitionTable competitions={archivedCompetitions} /></div>
          </details>
        </main>

        <aside className="hidden lg:block lg:col-span-4">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pr-2"><Timeline items={timelineItems} /></div>
        </aside>
      </div>

      <div className="text-center">
        <p className="text-xs text-ink-400 dark:text-ink-600 mb-4">{t('competitionSourceNote')}</p>
        <Link href="/blog/ai-competitions-2026" className="text-sm text-vermilion hover:underline">{t('competitionGuideLink')} →</Link>
      </div>
    </div>
  )
}
