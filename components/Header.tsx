'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Feather, Menu, PenLine, X, Search, Rss } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { categoryMeta } from '@/lib/categories'
import { siteConfig } from '@/lib/site'

const mainNav = [
  { href: '/', label: '首页' }, { href: '/explore', label: '探索' }, { href: '/blog', label: '文章' },
  { href: '/stats', label: '赛事统计' }, { href: '/archives', label: '归档' }, { href: '/tags', label: '标签' }, { href: '/about', label: '关于' },
]
const subNav = Object.entries(categoryMeta).map(([slug, { label }]) => ({
  href: `/categories/${slug}`, label,
}))

function Brand() {
  return (
    <>
      <Feather aria-hidden="true" />
      <span><b>{siteConfig.name}</b><small>记录 · 思考 · 创造</small></span>
    </>
  )
}

const draftKey = 'hongjian:sky-note:v1'
const privacy = '仅保存于本浏览器，不会发布。'

function SkyHeader() {
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState(privacy)
  const toggle = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const note = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (open) firstLink.current?.focus()
  }, [open])

  function openNote() {
    setOpen(false)
    if (!note.current) return
    try {
      note.current.value = localStorage.getItem(draftKey) ?? ''
      setMessage(privacy)
    } catch {
      setMessage('无法读取本机草稿，请检查浏览器存储权限。')
    }
    dialog.current?.showModal()
    note.current.focus()
  }

  function saveNote() {
    if (!note.current) return
    try {
      localStorage.setItem(draftKey, note.current.value)
      setMessage('草稿已保存。' + privacy)
    } catch {
      setMessage('保存失败，请先复制文字，再检查浏览器存储空间和权限。')
    }
  }

  return (
    <header
      className="sky-header"
      data-open={open}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          toggle.current?.focus()
        }
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <Link className="sky-brand" href="/" onClick={() => setOpen(false)}>
        <Brand />
      </Link>
      <nav id="sky-nav" className="sky-nav" aria-label="主导航" onClick={() => setOpen(false)}>
        <Link href="/" aria-current="page" ref={firstLink}>首页</Link>
        <Link href="/blog">文章</Link>
        <Link href="/explore">分类</Link>
        <Link href="/about">关于</Link>
        <Link href="/search">搜索</Link>
      </nav>
      <button type="button" className="sky-note" aria-label="写下此刻" aria-haspopup="dialog" onClick={openNote}>
        <PenLine aria-hidden="true" size={16} /><span>写下此刻</span>
      </button>
      <button type="button" className="sky-menu-toggle" ref={toggle} aria-expanded={open}
        aria-label={open ? '关闭导航菜单' : '打开导航菜单'} aria-controls="sky-nav" onClick={() => setOpen(value => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <dialog ref={dialog} className="sky-dialog" aria-labelledby="sky-note-title">
        <header>
          <h2 id="sky-note-title">写下此刻</h2>
          <button type="button" aria-label="关闭" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </header>
        <label htmlFor="sky-draft">此刻的想法</label>
        <textarea id="sky-draft" ref={note} rows={6} aria-describedby="sky-note-status" onChange={() => setMessage(privacy)} />
        <p role="status" id="sky-note-status">{message}</p>
        <button type="button" className="sky-button" onClick={saveNote}>保存到本机</button>
      </dialog>
    </header>
  )
}

export function Header() {
  const pathname = usePathname()
  return pathname === '/' ? <SkyHeader /> : <InnerHeader key={pathname} pathname={pathname} />
}

function InnerHeader({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState<'columns' | 'mobile' | null>(null)
  const nav = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const columnsToggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    if (open === 'mobile') nav.current?.querySelector('a')?.focus()

    function closeOutside(event: Event) {
      const target = event.target
      if (target instanceof Node && !nav.current?.contains(target) && !mobileToggle.current?.contains(target)) {
        setOpen(null)
      }
    }
    const screen = window.matchMedia('(max-width: 999px)')
    const close = () => setOpen(null)
    screen.addEventListener('change', close)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      screen.removeEventListener('change', close)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  return (
    <header className="site-header sticky top-0 z-50 w-full" onKeyDown={event => {
      if (event.key !== 'Escape' || !open) return
      const toggle = open === 'mobile' ? mobileToggle : columnsToggle
      setOpen(null)
      toggle.current?.focus()
    }}>
      <div className="site-header-inner">
        <Link href="/" className="site-brand sky-brand"><Brand /></Link>
        <nav ref={nav} id="site-nav" className="site-nav" aria-label="主导航" data-mobile-open={open === 'mobile'}>
          {mainNav.map(({ href, label }) => (
            <Link key={href} href={href} className="site-nav-link" onClick={() => setOpen(null)}
              aria-current={pathname === href ? 'page' : pathname?.startsWith(`${href}/`) ? 'location' : undefined}>
              {label}
            </Link>
          ))}
          <div className="site-columns" onBlur={event => {
            if (open === 'columns' && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(null)
          }}>
            <button ref={columnsToggle} type="button" className="site-nav-link site-nav-menu"
              data-current={pathname?.startsWith('/categories/')} aria-expanded={open === 'columns'}
              aria-controls="site-columns" onClick={() => setOpen(open === 'columns' ? null : 'columns')}>
              栏目<span aria-hidden="true" />
            </button>
            <span className="site-columns-title">栏目</span>
            <div id="site-columns" className="site-nav-dropdown">
              {subNav.map(({ href, label }) => (
                <Link key={href} href={href} className="site-nav-dropdown-link" onClick={() => setOpen(null)}
                  aria-current={pathname === href ? 'page' : undefined}>{label}</Link>
              ))}
            </div>
          </div>
        </nav>
        <div className="site-header-actions">
          <Link href="/search" aria-label="搜索文章" className="site-icon-button" aria-current={pathname === '/search' ? 'page' : undefined}>
            <Search aria-hidden="true" size={19} />
          </Link>
          <a href="/rss.xml" aria-label="RSS 订阅" className="site-icon-button"><Rss aria-hidden="true" size={18} /></a>
          <button ref={mobileToggle} type="button" className="site-icon-button site-menu-toggle" aria-controls="site-nav"
            aria-label={open === 'mobile' ? '关闭导航菜单' : '打开导航菜单'} aria-expanded={open === 'mobile'}
            onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}>
            {open === 'mobile' ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
