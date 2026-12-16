'use client'

import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Box, Clock3, Code2, Compass, Sprout, X } from 'lucide-react'
import { categoryMeta } from '@/lib/categories'
import type { Post } from '@/lib/posts'
import { SkyMotion } from './SkyMotion'

type HomePost = Pick<Post, 'id' | 'title' | 'description' | 'date' | 'categories' | 'tags'> & {
  minutes: number
  shortTitle: string
}
interface HomeEditorialProps { posts: HomePost[]; categories: string[]; tagCount: number }

const HERO_COUNT = 5
const PAGE_SIZE = 6
const signs = [
  { slug: 'tutorials', icon: Code2, text: '从第一行代码开始' },
  { slug: 'market', icon: Box, text: '读懂行业新动向' },
  { slug: 'inspiration', icon: Sprout, text: '在日常中找灵感' },
  { slug: 'events', icon: Compass, text: '寻找下一场挑战' },
]

/** 台阶封面按位置配图；短标题只用于展示，链接保留原文全名。 */
function ArticleStep({ post, index }: { post: HomePost; index: number }) {
  const level = HERO_COUNT - index
  return (
    <li className="sky-step">
      <Link className="sky-face" href={`/blog/${post.id}`} prefetch={false} title={post.title} aria-label={post.title}>
        <span className="sky-index">
          <b aria-hidden="true"><span>{String(level).padStart(2, '0')}</span><span>{String(index + 1).padStart(2, '0')}</span></b>
          <time dateTime={post.date}>{post.date.slice(0, 7).replace('-', '.')}</time>
        </span>
        <span className="sky-cover">
          <img src={`/images/sky-cover-${level}.webp`} width={400} height={320} alt="" />
        </span>
        <span className="sky-copy">
          <b>{post.shortTitle}</b>
          <small>{post.description}</small>
          <span className="sky-tags">{post.tags.map(tag => <i key={tag}>#{tag}</i>)}</span>
        </span>
        <span className="sky-minutes"><Clock3 size={15} aria-hidden="true" />{post.minutes} 分钟</span>
      </Link>
    </li>
  )
}

/** 首屏与下方列表共享同一份筛选结果，切换栏目时重置已追加的页数。 */
export function HomeEditorial({ posts, categories, tagCount }: HomeEditorialProps) {
  const hero = useRef<HTMLElement>(null)
  const firstNewLink = useRef<HTMLAnchorElement>(null)
  const [activeCategory, setActiveCategory] = useState('all')
  const [visibleCount, setVisibleCount] = useState(HERO_COUNT)
  const filteredPosts = useMemo(() => activeCategory === 'all'
    ? posts : posts.filter(post => post.categories.includes(activeCategory)), [activeCategory, posts])
  const selected = categoryMeta[activeCategory]?.label

  // 新文章插在“加载更多”之前，让键盘用户能从第一篇新增文章开始阅读。
  useEffect(() => {
    if (visibleCount > HERO_COUNT) firstNewLink.current?.focus()
  }, [visibleCount])

  function chooseCategory(slug: string, returnToArticles = false) {
    setActiveCategory(activeCategory === slug ? 'all' : slug)
    setVisibleCount(HERO_COUNT)
    if (returnToArticles) {
      const stairs = hero.current?.querySelector<HTMLOListElement>('#home-articles')
      stairs?.focus({ preventScroll: true })
      stairs?.scrollIntoView({ block: 'center' })
    }
  }

  return (
    <div className="sky-home">
      <section className="sky-hero" ref={hero} aria-label="鸿渐Space 首页">
        <div className="sky-world">
          <picture>
            <source media="(max-width: 999px)" srcSet="/images/sky-steps-mobile.jpg" width={900} height={1100} />
            <img src="/images/sky-steps-world.jpg" alt="" width={1536} height={1024} loading="eager" />
          </picture>
          <SkyMotion />
          <Link className="sky-gate" href="/about">
            <b>我的博客</b><small>记录所见，随想随写</small><i aria-hidden="true" />
          </Link>
          <ol className="sky-stairs" id="home-articles" aria-label="最新阅读" tabIndex={-1}>
            {filteredPosts.slice(0, HERO_COUNT).map((post, index) => (
              <ArticleStep key={`${activeCategory}:${post.id}`} post={post} index={index} />
            ))}
          </ol>
          {filteredPosts.length === 0 && <p className="sky-empty" role="status">暂无文章</p>}
        </div>
        <div className="sky-intro">
          <h1>在文字里<br />建造另一种可能</h1>
          <p className="sky-lede">这里记录技术、设计与生活的交汇。<br />一步一个故事，通向更广阔的世界。</p>
          <dl className="sky-stats">
            <div><dt>{posts.length}</dt><dd>篇文章</dd></div>
            <div><dt>{categories.length}</dt><dd>个分类</dd></div>
            <div><dt>{tagCount}</dt><dd>个标签</dd></div>
          </dl>
          <Link className="sky-button" href="/blog">开始阅读 <ArrowRight size={20} aria-hidden="true" /></Link>
          <p className="sky-verse">代码构建现实<br />文字安放内心<br />愿我们在更高处相遇。</p>
        </div>
        <p className="sky-inscription">一步一篇文章<br />也是一步更好的自己</p>
        <aside className="sky-signs" aria-label="按主题筛选文章">
          {signs.map(({ slug, icon: Icon, text }) => (
            <button type="button" className="sky-sign" key={slug} aria-pressed={activeCategory === slug}
              aria-controls="home-articles" onClick={() => chooseCategory(slug)}>
              <Icon aria-hidden="true" />
              <span><b>{categoryMeta[slug].label}</b><small>{text}</small></span>
            </button>
          ))}
          {selected && (
            <button type="button" className="sky-reset" aria-controls="home-articles" onClick={() => chooseCategory('all')}>
              清除筛选：{selected}<X size={14} aria-hidden="true" />
            </button>
          )}
        </aside>
      </section>
      <section className="sky-library" aria-label="更多文章">
        <h2>继续阅读</h2>
        <p role="status">
          {selected ?? '全部文章'} · {visibleCount >= filteredPosts.length
            ? `已展示全部 ${filteredPosts.length} 篇文章`
            : `已展示 ${visibleCount} / ${filteredPosts.length} 篇`}
        </p>
        <div className="sky-filters">
          <button type="button" aria-pressed={!selected} aria-controls="home-articles" onClick={() => chooseCategory('all', true)}>全部</button>
          {categories.map(slug => (
            <span key={slug}>
              <button type="button" aria-pressed={activeCategory === slug} aria-controls="home-articles"
                onClick={() => chooseCategory(slug, true)}>{categoryMeta[slug].label}</button>
              <Link href={`/categories/${slug}`} prefetch={false} aria-label={`进入${categoryMeta[slug].label}栏目`}>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </span>
          ))}
        </div>
        <ol className="sky-more" id="sky-more" start={HERO_COUNT + 1}>
          {filteredPosts.slice(HERO_COUNT, visibleCount).map((post, index) => (
            <li key={post.id}>
              <Link href={`/blog/${post.id}`} prefetch={false}
                ref={index + HERO_COUNT === visibleCount - PAGE_SIZE ? firstNewLink : null}>
                <time dateTime={post.date}>{post.date}</time>
                <b>{post.title}</b>
                <small>{post.minutes} 分钟</small>
              </Link>
            </li>
          ))}
        </ol>
        {visibleCount < filteredPosts.length && (
          <button type="button" className="sky-button" aria-controls="sky-more" onClick={() => setVisibleCount(count => count + PAGE_SIZE)}>
            加载更多文章 <ArrowRight size={16} aria-hidden="true" />
          </button>
        )}
        <nav className="sky-links" aria-label="更多导航">
          <Link href="/blog">全部文章</Link>
          <Link href="/search">搜索文章</Link>
          <Link href="/explore">探索主题</Link>
          <Link href="/stats">赛事统计</Link>
          <Link href="/archives">归档</Link>
          <Link href="/tags">标签</Link>
          <a href="/rss.xml">RSS 订阅</a>
        </nav>
      </section>
    </div>
  )
}
