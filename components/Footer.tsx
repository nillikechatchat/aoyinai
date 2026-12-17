import Link from 'next/link'
import { siteConfig } from '@/lib/site'
import { Feather } from 'lucide-react'
import { categoryMeta } from '@/lib/categories'

export function Footer() {
  return (
    <footer className="site-footer mt-auto">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <Link href="/" className="site-footer-brand">
            <Feather size={23} strokeWidth={1.4} aria-hidden="true" />{siteConfig.name}
          </Link>
          <nav className="site-footer-nav" aria-label="页脚导航">
            <Link href="/blog">文章</Link>
            <Link href="/explore">探索</Link>
            <Link href="/archives">归档</Link>
            <Link href="/tags">标签</Link>
            <Link href="/roadmap">学习路线</Link>
            <Link href="/bookmarks">收藏</Link>
            <Link href="/community">社区</Link>
            <Link href="/about">关于</Link>
            <a href="/rss.xml">RSS</a>
          </nav>
        </div>
        <nav className="site-footer-categories" aria-label="主题栏目">
          {Object.entries(categoryMeta).map(([slug, { label }]) => (
            <Link key={slug} href={`/categories/${slug}`}>{label}</Link>
          ))}
        </nav>
        <div className="site-footer-meta">
          <span id="busuanzi_container_site_pv">本站总访问量 <span id="busuanzi_value_site_pv">--</span> 次</span>
          <span id="busuanzi_container_site_uv">总访客 <span id="busuanzi_value_site_uv">--</span> 人</span>
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        </div>
      </div>
    </footer>
  )
}
