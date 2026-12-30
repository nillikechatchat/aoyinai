import StatsPageContent from '@/components/StatsPageContent'
import { siteConfig } from '@/lib/site'

export const metadata = {
  title: '2026 AI competitions',
  description: 'A visual overview of 2026 AI competitions, including prize pools, timelines, categories, and participation.',
  alternates: { canonical: `${siteConfig.url}/stats` }
}

export default function StatsPage() {
  return <StatsPageContent />
}
