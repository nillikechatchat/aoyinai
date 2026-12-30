import { siteConfig } from '@/lib/site'
import { TagsContent } from '@/components/TagsContent'
import { getAllTags } from '@/lib/posts'

export const metadata = {
  title: 'Tags',
  alternates: { canonical: `${siteConfig.url}/tags` }
}

export default function TagsPage() {
  return <TagsContent tags={getAllTags()} />
}
