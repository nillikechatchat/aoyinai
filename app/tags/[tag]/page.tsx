import { notFound } from 'next/navigation'
import { getPostsByTag, getAllTags } from '@/lib/posts'
import { siteConfig } from '@/lib/site'
import { TagDetailContent } from '@/components/TagDetailContent'

export function generateStaticParams() {
  return getAllTags().map(tag => ({ tag: encodeURIComponent(tag) }))
}

export async function generateMetadata({ params }: { params: { tag: string } }) {
  const decoded = decodeURIComponent(params.tag)
  return {
    title: `#${decoded}`,
    alternates: { canonical: `${siteConfig.url}/tags/${params.tag}` }
  }
}

export default function TagDetailPage({ params }: { params: { tag: string } }) {
  const decoded = decodeURIComponent(params.tag)
  const posts = getPostsByTag(decoded)
  if (posts.length === 0) notFound()
  return <TagDetailContent tag={decoded} posts={posts} />
}
