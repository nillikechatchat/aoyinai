import type { Metadata } from 'next'
import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { CommunityContent } from '@/components/CommunityContent'

export const metadata: Metadata = {
  title: 'AI communities',
  description: 'Recommended communities for AI learning, development, and security, including Datawhale, Hermes Agent, and NSFOCUS AISS.',
  alternates: { canonical: `${siteConfig.url}/community` },
}

export default function CommunityPage() {
  return <CommunityContent />
}
