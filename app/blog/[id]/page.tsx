import { notFound } from 'next/navigation'
import { getPostById, getSortedPosts, getPostForLocale } from '@/lib/posts'
import { siteConfig } from '@/lib/site'
import { ReadingProgress } from '@/components/ReadingProgress'
import { ArticleContent } from '@/components/ArticleContent'
import { ArticleSpeech } from '@/components/ArticleSpeech'
import { ArticleHead } from '@/components/ArticleHead'
import { ArticleBreadcrumb } from '@/components/ArticleBreadcrumb'
import { ArticleBackLink } from '@/components/ArticleBackLink'
import { ArticleTags } from '@/components/ArticleTags'
import { markdownToHtml } from '@/lib/markdown'
import { extractTableOfContents } from '@/lib/toc'

export function generateStaticParams() {
  return getSortedPosts().map(post => ({ id: post.id }))
}

export async function generateMetadata({ params }: { params: { id: string } }) {
  const post = getPostById(params.id)
  if (!post) return {}
  const english = getPostForLocale(post, 'en-US')
  const url = `${siteConfig.url}/blog/${params.id}`
  return {
    title: english.title,
    description: english.description,
    alternates: { canonical: url },
    openGraph: {
      title: english.title,
      description: english.description,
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
  const english = getPostForLocale(post, 'en-US')
  const initial = [
    { locale: 'en-US', html: await markdownToHtml(english.content), toc: extractTableOfContents(english.content) },
    { locale: 'zh-CN', html: await markdownToHtml(post.content), toc: extractTableOfContents(post.content) },
  ]

  return (
    <div className="reader">
      <ReadingProgress />
      <ArticleBreadcrumb categories={post.categories} />
      <ArticleHead key={post.id} post={post} />
      <ArticleSpeech key={post.id} post={post} />
      <ArticleContent key={post.id} post={post} initial={initial} />
      <footer className="reader-end">
        <ArticleTags tags={post.tags} />
        <ArticleBackLink />
      </footer>
    </div>
  )
}
