import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import StatsPage from './page'
import { CompetitionTable } from '@/components/StatsPageContent'
import { resolveCompetition } from '@/lib/competitions'
import { createCompetitionRecord } from '@/lib/competitions.fixtures'

declare const describe: (name: string, run: () => void) => void
declare const it: (name: string, run: () => void) => void
declare const expect: (actual: string) => {
  toContain: (expected: string) => void
}

describe('赛事统计页', () => {
  it('渲染活跃统计、来源链接、折叠归档区和响应式时间轴', () => {
    const html = renderToStaticMarkup(createElement(StatsPage))

    expect(html).toContain('Open for registration')
    expect(html).toContain('Archived competitions (')
    expect(html).toContain('https://www.drivendata.org/competitions/306/competition-doe-gems/')
    expect(html).toContain('lg:hidden')
    expect(html).toContain('sticky top-24')
    expect(html).toContain('#competition-doe-gems-prize-challenge-2026')
  })

  it('为已修订赛事渲染可展开的变更历史', () => {
    const competition = resolveCompetition(createCompetitionRecord({
      changes: [
        {
          date: '2026-07-10',
          summary: '更新报名截止日期',
          sourceUrl: 'https://example.com/update',
          changes: { deadline: '2026-08-01', deadlineLabel: '8月1日' },
        },
      ],
    }))
    const html = renderToStaticMarkup(createElement(CompetitionTable, { competitions: [competition] }))

    expect(html).toContain('View 1 updates')
    expect(html).toContain('更新报名截止日期')
    expect(html).toContain('https://example.com/update')
  })
})
