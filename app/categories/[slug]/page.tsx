import { notFound } from 'next/navigation'
import { JournalIndex } from '@/components/PostCard'
import { getPostsByCategory } from '@/lib/posts'
import { categoryMeta, getCategoryMeta } from '@/lib/categories'
import { siteConfig } from '@/lib/site'

export function generateStaticParams() {
  return Object.keys(categoryMeta).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const meta = getCategoryMeta(params.slug, 'en-US')
  return {
    title: meta?.label || params.slug,
    description: meta?.desc,
    alternates: { canonical: `${siteConfig.url}/categories/${params.slug}` }
  }
}

export default function CategoryPage({ params }: { params: { slug: string } }) {
  if (!categoryMeta[params.slug]) notFound()
  return <JournalIndex posts={getPostsByCategory(params.slug)} slug={params.slug} />
}
