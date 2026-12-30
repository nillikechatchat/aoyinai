import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site'
import { ExploreContent } from '@/components/ExploreContent'
import { getSortedPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Explore topics',
  description: 'Browse every topic and start with its latest article, from AI foundations to multi-agent engineering.',
  alternates: { canonical: `${siteConfig.url}/explore` },
}

export default function ExplorePage() {
  return <ExploreContent posts={getSortedPosts()} />
}
