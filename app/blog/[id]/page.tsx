import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Eye, Tag } from 'lucide-react'
import { getPostById, getSortedPosts, markdownToHtml } from '@/lib/posts'
import { calculateReadingTime } from '@/lib/reading'
import { categoryMeta } from '@/lib/categories'
import { siteConfig } from '@/lib/site'
import { extractTableOfContents } from '@/lib/toc'
import { ReadingProgress } from '@/components/ReadingProgress'
import { TableOfContents } from '@/components/TableOfContents'

export function generateStaticParams() {
  return getSortedPosts().map((p) => ({ id: p.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = getPostById(params.id)
  if (!post) return {}
  const url = `${siteConfig.url}/blog/${params.id}`
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      type: 'article' as const,
      publishedTime: post.date,
      tags: post.tags,
      url
    }
  }
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = getPostById(params.id)
  if (!post) notFound()

  const htmlContent = await markdownToHtml(post.content)
  const tableOfContents = extractTableOfContents(post.content)
  const readingTime = calculateReadingTime(post.content)
  const date = new Date(post.date).toLocaleDateString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })

  return (
    <div className="reader">
      <ReadingProgress />
      <nav className="reader-path" aria-label="面包屑">
        <Link href="/">首页</Link>
        <span aria-hidden="true">/</span>
        <Link href="/blog" aria-label="返回文章列表">文章</Link>
        {post.categories.map(cat => (
          <span key={cat}>
            <span aria-hidden="true">/</span>
            <Link href={`/categories/${cat}`} style={{ color: categoryMeta[cat]?.color }}>
              {categoryMeta[cat]?.label || cat}
            </Link>
          </span>
        ))}
      </nav>

      <header className="reader-head">
        <h1>{post.title}</h1>
        {post.description && <p>{post.description}</p>}
        <div className="reader-meta">
          <time dateTime={post.date}>
            <Calendar size={15} aria-hidden="true" />{date}
          </time>
          <span><Clock size={15} aria-hidden="true" />{readingTime} 分钟阅读</span>
          <span id="busuanzi_container_page_pv">
            <Eye size={16} aria-hidden="true" />
            <span><span id="busuanzi_value_page_pv" /> 次阅读</span>
          </span>
        </div>
      </header>

      <TableOfContents items={tableOfContents} />
      <article className="prose" dangerouslySetInnerHTML={{ __html: htmlContent }} />

      <footer className="reader-end">
        {post.tags.length > 0 && (
          <nav className="reader-tags" aria-label="文章标签">
            <Tag size={16} aria-hidden="true" />
            {post.tags.map(tag => (
              <Link key={tag} href={`/tags/${encodeURIComponent(tag)}`} prefetch={false}>{tag}</Link>
            ))}
          </nav>
        )}
        <Link href="/blog" className="reader-back">
          <ArrowLeft size={16} aria-hidden="true" />返回文章列表
        </Link>
      </footer>
    </div>
  )
}
