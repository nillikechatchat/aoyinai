import { getSortedPosts } from '@/lib/posts'
import { SearchClient } from '@/components/SearchClient'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: 'Search articles',
  description: 'Search article titles, descriptions, tags, categories, and full text.',
  alternates: { canonical: `${siteConfig.url}/search` }
}

export default function SearchPage() {
  return <SearchClient posts={getSortedPosts()} />
}
