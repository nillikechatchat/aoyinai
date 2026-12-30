import { JournalIndex } from '@/components/PostCard'
import { getSortedPosts } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: 'All articles',
  description: 'Browse AI guides, industry news, study and career advice, competitions, and more by publication date.',
  alternates: { canonical: `${siteConfig.url}/blog` }
}

export default function BlogPage() {
  return <JournalIndex posts={getSortedPosts()} />
}
