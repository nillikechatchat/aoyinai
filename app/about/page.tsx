import type { Metadata } from 'next'
import { AboutContent } from '@/components/AboutContent'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'About',
  description: 'About Hongjian Space: a multilingual blog for AI learners and developers, with guides, projects, communities, and open-source work.',
  alternates: { canonical: `${siteConfig.url}/about` },
}

export default function AboutPage() {
  return <AboutContent />
}
