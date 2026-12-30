import { HomeEditorial } from '@/components/HomeEditorial'
import { getSortedPosts } from '@/lib/posts'
import { categoryMeta } from '@/lib/categories'
import { calculateReadingTime } from '@/lib/reading'

export default function HomePage() {
  const articles = getSortedPosts()
  const tagCount = new Set(articles.flatMap(post => post.tags)).size
  const posts = articles.map(({ id, title, description, date, categories, tags, content, translations }) => ({
    id,
    title,
    description,
    date,
    categories,
    tags,
    translations: translations
      ? Object.fromEntries(Object.entries(translations).map(([locale, translation]) => [locale, {
        title: translation?.title,
        description: translation?.description,
      }]))
      : undefined,
    minutes: calculateReadingTime(content),
  }))

  return <HomeEditorial posts={posts} categories={Object.keys(categoryMeta)} tagCount={tagCount} />
}
