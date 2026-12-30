import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site'
import { BookmarksContent } from '@/components/BookmarksContent'

export const metadata: Metadata = {
  title: 'Bookmarks',
  description: 'A curated reading list covering agent engineering, skills, AI tools, and open-source projects.',
  alternates: { canonical: `${siteConfig.url}/bookmarks` }
}

export default function BookmarksPage() {
  return <BookmarksContent />
}
