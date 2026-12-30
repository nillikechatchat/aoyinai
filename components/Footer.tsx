'use client'

import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { Feather } from 'lucide-react'
import { getCategoryMeta } from '@/lib/categories'
import { useI18n } from '@/lib/i18n/provider'

const categorySlugs = ['tutorials', 'market', 'majors', 'events', 'hackathons', 'cloud-deals', 't-agent', 'inspiration']

export function Footer() {
  const { locale, t } = useI18n()
  const links = [
    { href: '/blog', label: t('articles') },
    { href: '/explore', label: t('explore') },
    { href: '/archives', label: t('archives') },
    { href: '/tags', label: t('tags') },
    { href: '/roadmap', label: t('roadmap') },
    { href: '/bookmarks', label: t('bookmarks') },
    { href: '/community', label: t('community') },
    { href: '/about', label: t('about') },
  ]
  return (
    <footer className="site-footer mt-auto">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <Link href="/" className="site-footer-brand">
            <Feather size={23} strokeWidth={1.4} aria-hidden="true" />{siteConfig.name}
          </Link>
          <nav className="site-footer-nav" aria-label={t('footerNav')}>
            {links.map(link => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          </nav>
        </div>
        <nav className="site-footer-categories" aria-label={t('columns')}>
          {categorySlugs.map(slug => <Link key={slug} href={`/categories/${slug}`}>{getCategoryMeta(slug, locale).label}</Link>)}
        </nav>
        <div className="site-footer-meta">
          <span id="busuanzi_container_site_pv">{t('siteVisits')} <span id="busuanzi_value_site_pv">--</span></span>
          <span id="busuanzi_container_site_uv">{t('visitors')} <span id="busuanzi_value_site_uv">--</span></span>
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  )
}
