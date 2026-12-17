import { JournalIndex } from '@/components/PostCard'
import { getSortedPosts } from '@/lib/posts'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: '全部文章',
  description: '按发布时间浏览 AI 实战、行业动态、升学就业和竞赛等栏目，查看文章摘要和预计阅读时长。',
  alternates: { canonical: `${siteConfig.url}/blog` }
}

export default function BlogPage() {
  return <JournalIndex posts={getSortedPosts()} />
}
