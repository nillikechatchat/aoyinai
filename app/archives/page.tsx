import { siteConfig } from '@/lib/site'
import { ArchivesContent } from '@/components/ArchivesContent'
import { getPostsByYear } from '@/lib/posts'

export const metadata = {
  title: 'Archive',
  alternates: { canonical: `${siteConfig.url}/archives` }
}

export default function ArchivesPage() {
  return <ArchivesContent byYear={getPostsByYear()} />
}
