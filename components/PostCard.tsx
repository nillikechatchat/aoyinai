import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Post } from '@/lib/posts'
import { calculateReadingTime } from '@/lib/reading'
import { categoryMeta } from '@/lib/categories'

const slugs = Object.keys(categoryMeta)
const publishDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Shanghai' })

interface PostCardProps {
  post: Post
  index?: number
  featured?: boolean
  category?: string
}

export function PostCard({ post, featured = false, category = post.categories[0] }: PostCardProps) {
  const date = publishDate.format(new Date(post.date))
  const meta = categoryMeta[category]
  const cover = Math.max(0, slugs.indexOf(category)) % 6 + 1

  return (
    <article>
      <Link href={`/blog/${post.id}`} prefetch={false} aria-label={post.title}
        className={`post-card journal-entry${featured ? ' journal-feature' : ''}`}>
        <div className="journal-meta">
          <time dateTime={date}>{date.replace(/-/g, '.')}</time>
          {meta && <span style={{ color: meta.color }}>{meta.label}</span>}
        </div>
        <div className="journal-copy">
          {featured && <span className="journal-kicker">最新发布</span>}
          <h2 className="journal-title">{post.title}</h2>
          {post.description && <p>{post.description}</p>}
          {featured && <span className="journal-open">阅读全文 <ArrowUpRight size={17} aria-hidden="true" /></span>}
        </div>
        <span className="journal-duration">约 {calculateReadingTime(post.content)} 分钟</span>
        {featured && <img className="journal-cover" src={`/images/sky-cover-${cover}.webp`} width={400} height={320} alt="" />}
      </Link>
    </article>
  )
}

export function JournalIndex({ posts, slug }: { posts: Post[]; slug?: string }) {
  const meta = slug ? categoryMeta[slug] : undefined
  return (
    <div className="journal">
      <header className="journal-head">
        <div>
          <h1>{meta?.label ?? '全部文章'}</h1>
          <p>{meta?.desc ?? '从 AI 入门实战到多智能体开发，按发布时间从新到旧排列。'}</p>
        </div>
        <span className="journal-count">共 {posts.length} 篇文章</span>
      </header>
      <nav className="journal-nav" aria-label="按栏目浏览文章">
        <Link href="/blog" aria-current={!slug ? 'page' : undefined}>全部文章</Link>
        {slugs.map((key) => (
          <Link key={key} href={`/categories/${key}`} prefetch={false} aria-current={slug === key ? 'page' : undefined}>
            {categoryMeta[key].label}
          </Link>
        ))}
      </nav>
      {posts.length === 0 && <p className="journal-empty">暂无文章</p>}
      {posts.map((post, index) => (
        <PostCard key={post.id} post={post} category={slug} featured={index === 0} />
      ))}
    </div>
  )
}
