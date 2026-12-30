import type { Metadata } from 'next'
import '@fontsource-variable/noto-serif-sc'
import './globals.css'
import './home.css'
import './inner.css'
import './library.css'
import './reader.css'
import './language.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { siteConfig } from '@/lib/site'
import { I18nProvider } from '@/lib/i18n/provider'

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: '%s — Hongjian Space' },
  description: siteConfig.description,
  keywords: ['AI', 'artificial intelligence', 'LLM', 'RAG', 'Agent', 'machine learning', 'tutorials', 'competitions', 'hackathons'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description
  },
  alternates: {
    canonical: siteConfig.url,
    types: { 'application/rss+xml': `${siteConfig.url}/rss.xml` }
  },
  robots: { index: true, follow: true }
}

const busuanziFallback = `(function(){setTimeout(function(){var pv=document.getElementById('busuanzi_value_site_pv');if(pv&&!pv.innerText)pv.innerText='--';var uv=document.getElementById('busuanzi_value_site_uv');if(uv&&!uv.innerText)uv.innerText='--';},5000);})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US">
      <body className="min-h-screen min-h-dvh bg-rice text-ink-900">
        <I18nProvider>
        {/* 渐卦六爻背景 — 保留节点，视觉弱化 */}
        <div className="hexagram-scene" aria-hidden="true">
          <div className="hexagram-orbit" />
          <div className="hexagram-plane">
            <div className="hexagram-lines">
              <span className="hexagram-line broken" style={{ '--line-index': 0 } as React.CSSProperties}><i /><i /></span>
              <span className="hexagram-line broken" style={{ '--line-index': 1 } as React.CSSProperties}><i /><i /></span>
              <span className="hexagram-line solid" style={{ '--line-index': 2 } as React.CSSProperties}><i /></span>
              <span className="hexagram-line broken" style={{ '--line-index': 3 } as React.CSSProperties}><i /><i /></span>
              <span className="hexagram-line solid" style={{ '--line-index': 4 } as React.CSSProperties}><i /></span>
              <span className="hexagram-line solid" style={{ '--line-index': 5 } as React.CSSProperties}><i /></span>
              <span className="hexagram-caption">风山渐</span>
            </div>
          </div>
        </div>
        <div className="paper-grain" aria-hidden="true" />
        <div className="page-wrapper relative z-10 flex min-h-dvh flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        {/* 不蒜子访问量统计 */}
        <script async src="https://busuanzi.ibruce.info/busuanzi/2.3/busuanzi.pure.mini.js"></script>
        <script dangerouslySetInnerHTML={{ __html: busuanziFallback }} />
        </I18nProvider>
      </body>
    </html>
  )
}
