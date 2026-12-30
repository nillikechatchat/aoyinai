'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Github, Rss } from 'lucide-react'
import { categoryMeta, getCategoryMeta } from '@/lib/categories'
import { useI18n } from '@/lib/i18n/provider'
import { socialLinks } from '@/lib/about-data'
import { siteConfig } from '@/lib/site'

const technologies = [
  { en: 'Next.js 14', zh: 'Next.js 14', ja: 'Next.js 14', ko: 'Next.js 14' },
  { en: 'Tailwind CSS', zh: 'Tailwind CSS', ja: 'Tailwind CSS', ko: 'Tailwind CSS' },
  { en: 'TypeScript', zh: 'TypeScript', ja: 'TypeScript', ko: 'TypeScript' },
  { en: 'rehype-pretty-code', zh: 'rehype-pretty-code', ja: 'rehype-pretty-code', ko: 'rehype-pretty-code' },
  { en: 'Shiki syntax highlighting', zh: 'Shiki 代码高亮', ja: 'Shikiコードハイライト', ko: 'Shiki 구문 강조' },
  { en: 'gray-matter', zh: 'gray-matter', ja: 'gray-matter', ko: 'gray-matter' },
  { en: 'remark-gfm', zh: 'remark-gfm', ja: 'remark-gfm', ko: 'remark-gfm' },
  { en: 'Vercel deployment', zh: 'Vercel 部署', ja: 'Vercelデプロイ', ko: 'Vercel 배포' },
  { en: 'Busuanzi analytics', zh: '不蒜子统计', ja: 'Busuanziアクセス解析', ko: 'Busuanzi 방문 통계' },
]

const projects = [
  {
    name: 'DSH_HJui', url: 'https://github.com/nillikechatchat/DSH_HJui', icon: 'D', tags: ['Web UI', 'TypeScript'],
    description: { 'zh-CN': 'DSH 平台的 Web UI 插件，为 DSH 交互界面提供可扩展的定制能力。', 'en-US': 'An extensible Web UI plugin that adds custom capabilities to the DSH interface.', 'ja-JP': 'DSHインターフェースに拡張機能を追加するWeb UIプラグイン。', 'ko-KR': 'DSH 인터페이스에 확장 기능을 더하는 Web UI 플러그인입니다.' },
  },
  {
    name: 'aoyinai', url: 'https://github.com/nillikechatchat/aoyinai', icon: 'a', tags: ['Next.js', 'TypeScript'],
    description: { 'zh-CN': '本站使用的博客引擎，基于 Next.js 构建，支持栏目浏览、全文搜索与五语言阅读。', 'en-US': 'The Next.js blog engine behind this site, with topic browsing, full-text search, and five-language reading.', 'ja-JP': 'Next.js製のブログエンジン。項目別閲覧、全文検索、5言語での読書に対応しています。', 'ko-KR': '이 사이트의 Next.js 블로그 엔진입니다. 주제별 탐색, 전체 검색, 5개 언어 읽기를 지원합니다.' },
  },
  {
    name: 'tm-divination', url: 'https://github.com/nillikechatchat/tm-divination', icon: 't', tags: ['Agent Skill'],
    description: { 'zh-CN': '国学推演 Agent Skill，把传统易学推演流程沉淀为可复用的智能体技能。', 'en-US': 'An agent skill that turns traditional Yijing divination into a reusable workflow.', 'ja-JP': '伝統的な易の占いを再利用可能なエージェントスキルにしたもの。', 'ko-KR': '전통적인 주역 점법을 재사용 가능한 에이전트 스킬로 정리했습니다.' },
  },
  {
    name: 'DevFlow_Agent', url: 'https://github.com/nillikechatchat/DevFlow_Agent', icon: 'D', tags: ['Spec-First', 'TypeScript'],
    description: { 'zh-CN': 'Spec-First 研发管控系统，以规格文档驱动开发流程的 Agent 化实现。', 'en-US': 'A spec-first development control system that applies agent workflows to specification-led delivery.', 'ja-JP': '仕様書を中心に開発を進めるエージェント対応の開発管理システム。', 'ko-KR': '명세를 중심으로 개발을 진행하는 에이전트 기반 개발 관리 시스템입니다.' },
  },
  {
    name: 'autoagent-moonbit', url: 'https://github.com/nillikechatchat/autoagent-moonbit', icon: 'a', tags: ['MoonBit', 'Agent Runtime'],
    description: { 'zh-CN': '用 MoonBit 实现的轻量级 Agent 运行时，聚焦低资源场景下的自动智能体执行。', 'en-US': 'A lightweight agent runtime built with MoonBit for low-resource environments.', 'ja-JP': '低リソース環境向けの、MoonBitで実装された軽量エージェントランタイム。', 'ko-KR': '낮은 자원 환경을 위해 MoonBit으로 구현한 경량 에이전트 런타임입니다.' },
  },
  {
    name: 'feishu-agent-memory', url: 'https://github.com/nillikechatchat/feishu-agent-memory', icon: 'f', tags: ['Skill'],
    description: { 'zh-CN': '飞书知识库与 Agent 记忆同步的技能实现，让智能体长期记忆与飞书文档保持同步。', 'en-US': 'Synchronises an agent’s long-term memory with Feishu documents.', 'ja-JP': 'エージェントの長期記憶とFeishuドキュメントを同期するスキル。', 'ko-KR': '에이전트의 장기 기억을 Feishu 문서와 동기화하는 스킬입니다.' },
  },
]

export function AboutContent() {
  const { locale, t } = useI18n()
  const language = locale.startsWith('en') ? 'en-US' : locale
  return (
    <div className="content-page mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="mb-10 text-center">
        <span className="seal text-lg px-4 py-2 mb-4 inline-block">{t('about')}</span>
        <h1 className="font-serif text-3xl font-bold text-ink-900 dark:text-ink-100 mb-3">{siteConfig.name}</h1>
        <p className="text-ink-500 dark:text-ink-600 max-w-lg mx-auto">{t('aboutIntro')}</p>
      </div>
      <hr className="mb-10 border-ink-100" />
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">览</span>{t('contentTopics')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {Object.keys(categoryMeta).map(slug => {
            const category = getCategoryMeta(slug, locale)
            return (
              <Link key={slug} href={`/categories/${slug}`} className="card group p-4 flex items-start gap-3">
                <span aria-hidden="true" className="seal text-[10px] px-1.5 py-0.5 shrink-0" style={{ borderColor: category.color, color: category.color }}>{category.seal}</span>
                <div><h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:underline">{category.label}</h3><p className="text-xs text-ink-500 dark:text-ink-600 mt-1">{category.desc}</p></div>
              </Link>
            )
          })}
        </div>
      </section>
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">链</span>{t('followMe')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {socialLinks.map(({ href, icon: Icon, label, key }) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="card group p-4 flex items-center gap-3 transition-all hover:border-vermilion/40">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-vermilion/10 text-vermilion group-hover:bg-vermilion/20 transition-colors"><Icon className="size-5" /></div>
              <div><h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">{label}</h3><p className="text-xs text-ink-500 dark:text-ink-600">{t(key)}</p></div>
            </a>
          ))}
        </div>
      </section>
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">技</span>{t('techStack')}</h2>
        <div className="card p-5"><div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {technologies.map(technology => <div key={technology.en} className="flex items-center gap-2 text-sm text-ink-600 dark:text-ink-400"><span className="w-1.5 h-1.5 rounded-full bg-vermilion/60" />{technology[language as keyof typeof technology] ?? technology.en}</div>)}
        </div></div>
      </section>
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">码</span>{t('qrFollow')}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="card p-5 text-center"><div className="mx-auto mb-3 w-40 h-40 relative"><Image src="/qrcode-knowledge.webp" alt={t('qrAltKnowledge')} fill className="object-contain" unoptimized /></div><p className="text-sm font-medium text-ink-800 dark:text-ink-200">{t('qrAltKnowledge')}</p><p className="text-xs text-ink-500 dark:text-ink-600 mt-1">{t('qrKnowledgeCaption')}</p></div>
          <div className="card p-5 text-center"><div className="mx-auto mb-3 w-40 h-40 relative"><Image src="/qrcode-wechat.webp" alt={t('qrAltWechat')} fill className="object-contain" unoptimized /></div><p className="text-sm font-medium text-ink-800 dark:text-ink-200">{t('qrAltWechat')}</p><p className="text-xs text-ink-500 dark:text-ink-600 mt-1">{t('qrWechatCaption')}</p></div>
        </div>
      </section>
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">源</span>{t('openSource')}</h2>
        <div className="grid gap-3">
          {projects.map(project => (
            <a key={project.name} href={project.url} target="_blank" rel="noopener noreferrer" className="card group p-5 transition-all hover:border-vermilion/40">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-jade/10 to-gold/10 text-jade group-hover:from-jade/20 group-hover:to-gold/20 transition-colors shrink-0"><span className="font-serif text-lg font-bold">{project.icon}</span></div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1"><h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">{project.name}</h3><span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">{t('openSource')}</span></div>
                  <p className="text-xs text-ink-500 dark:text-ink-600 mb-2">{project.description[language as keyof typeof project.description] ?? project.description['en-US']}</p>
                  <div className="flex flex-wrap gap-1.5">{project.tags.map(tag => <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-full border border-ink-200/30 dark:border-ink-800/30 text-ink-400">{tag}</span>)}</div>
                  <span className="text-[10px] text-ink-400 dark:text-ink-700 mt-2 inline-block">{project.url.replace('https://github.com/', 'github.com/')}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">友</span>{t('friends')}</h2>
        <div className="grid gap-3">
          <a href="https://scale-os.hongmaple.top/" target="_blank" rel="noopener noreferrer" className="card group p-5 transition-all hover:border-vermilion/40 h-full"><div className="flex items-start gap-4"><div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-vermilion/10 to-gold/10 text-vermilion group-hover:from-vermilion/20 group-hover:to-vermilion/20 transition-colors shrink-0"><span className="font-serif text-lg font-bold">S</span></div><div className="flex-1 min-w-0"><div className="flex items-center gap-2 mb-1"><h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">SCALE OS</h3><span className="text-[9px] px-1.5 py-0.5 rounded-full bg-vermilion/10 text-vermilion">{t('toolTag')}</span></div><p className="text-xs text-ink-500 dark:text-ink-600 mb-2 line-clamp-2">{t('scaleDescription')}</p><span className="text-[10px] text-ink-400 dark:text-ink-700">scale-os.hongmaple.top</span></div></div></a>
          <a href="https://shun1989.github.io/" target="_blank" rel="noopener noreferrer" className="card group p-5 transition-all hover:border-vermilion/40 h-full"><div className="flex items-start gap-4"><div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br from-jade/10 to-gold/10 text-jade group-hover:from-jade/20 group-hover:to-gold/20 transition-colors shrink-0"><span className="font-serif text-lg font-bold">E</span></div><div className="flex-1 min-w-0"><div className="flex items-center gap-2 mb-1"><h3 className="font-medium text-sm text-ink-800 dark:text-ink-200 group-hover:text-vermilion transition-colors">{t('ericGarden')}</h3><span className="text-[9px] px-1.5 py-0.5 rounded-full bg-jade/10 text-jade">{t('blogTag')}</span></div><p className="text-xs text-ink-500 dark:text-ink-600 mb-2 line-clamp-2">{t('ericDescription')}</p><span className="text-[10px] text-ink-400 dark:text-ink-700">shun1989.github.io</span></div></div></a>
        </div>
        <p className="mt-4 text-[10px] text-ink-400 dark:text-ink-700">{t('friendsNote')}</p>
      </section>
      <section className="mb-12">
        <h2 className="font-serif text-xl font-bold text-ink-800 dark:text-ink-200 mb-6 flex items-center gap-2"><span className="seal text-xs px-2 py-0.5">联</span>{t('contactLink')}</h2>
        <div className="card p-5"><p className="text-sm text-ink-600 dark:text-ink-400 mb-4">{t('contactIntro')}</p><div className="flex flex-wrap gap-3">
          <a href="https://github.com/nillikechatchat/aoyinai/issues" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-vermilion hover:underline"><Github className="size-4" />GitHub Issues</a>
          <a href="/rss.xml" className="inline-flex items-center gap-1.5 text-sm text-vermilion hover:underline"><Rss className="size-4" />{t('rssSubscribeLabel')}</a>
        </div></div>
      </section>
      <hr className="mb-10 border-ink-100" />
      <div className="text-center"><p className="text-xs text-ink-400 dark:text-ink-700">{'©'} {new Date().getFullYear()} {siteConfig.name}</p></div>
    </div>
  )
}
