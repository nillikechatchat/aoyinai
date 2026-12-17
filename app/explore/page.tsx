import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { CategoryCard } from '@/components/CategoryCard'
import { categoryMeta } from '@/lib/categories'
import { getSortedPosts, type Post } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: '探索主题',
  description: '浏览各栏目的文章数量和最新一篇，从 AI 入门实战、模型计费、竞赛备赛到多智能体开发。',
  alternates: { canonical: `${siteConfig.url}/explore` },
}

export default function ExplorePage() {
  const posts = getSortedPosts()
  const topics = new Map<string, { count: number; latest: Pick<Post, 'id' | 'title'> }>()
  for (const { id, title, categories } of posts) {
    for (const slug of new Set(categories)) {
      const topic = topics.get(slug)
      if (topic) topic.count++
      else topics.set(slug, { count: 1, latest: { id, title } })
    }
  }

  return (
    <div className="journal">
      <header className="journal-head">
        <div>
          <h1>探索主题</h1>
          <p>从搭建知识库、核算模型成本到备赛求职，按栏目翻阅，也可以直接读每栏的最新文章。</p>
        </div>
        <Link href="/blog" className="journal-all">
          全部文章 <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </header>
      <div className="journal-topics">
        {Object.keys(categoryMeta).map((slug, index) => {
          const topic = topics.get(slug)
          return (
            <CategoryCard key={slug} slug={slug} index={index}
              count={topic?.count ?? 0} latest={topic?.latest} />
          )
        })}
      </div>
    </div>
  )
}
