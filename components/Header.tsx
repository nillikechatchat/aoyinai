'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Feather, Menu, PenLine, X, Search, Rss } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { HongjianLogo } from './HongjianLogo'

const mainNav = [
  { href: '/', label: '首页' }, { href: '/explore', label: '探索' }, { href: '/blog', label: '文章' },
  { href: '/stats', label: '赛事统计' }, { href: '/archives', label: '归档' }, { href: '/tags', label: '标签' }, { href: '/about', label: '关于' },
]
const subNav = [
  { href: '/categories/tutorials', label: 'AI 入门实战' }, { href: '/categories/inspiration', label: '灵感' }, { href: '/categories/market', label: '行业动态' }, { href: '/categories/majors', label: '升学就业' },
  { href: '/categories/events', label: '竞赛活动' }, { href: '/categories/hackathons', label: '黑客松' }, { href: '/categories/cloud-deals', label: '算力优惠' }, { href: '/categories/t-agent', label: 'T-agent' },
]

export function SiteFonts() {
  if (usePathname() === '/') return null
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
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
        <Feather aria-hidden="true" />
        <span><b>鸿渐Space</b><small>记录 · 思考 · 创造</small></span>
      </Link>
      <nav id="sky-nav" className="sky-nav" aria-label="主导航" onClick={() => setOpen(false)}>
        <Link href="/" aria-current="page" ref={firstLink}>首页</Link>
        <Link href="/blog">文章</Link>
        <Link href="/explore">分类</Link>
        <Link href="/about">关于</Link>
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
  const [isOpen, setIsOpen] = useState(false)
  const [columnsOpen, setColumnsOpen] = useState(false)
  const pathname = usePathname()
  if (pathname === '/') return <SkyHeader />
  return (
    <header className="site-header sticky top-0 z-50 w-full">
      <div className="site-header-inner mx-auto flex h-16 max-w-[1500px] items-center justify-between px-4 sm:px-8">
        <Link href="/" className="site-brand flex items-center gap-2.5">
          <HongjianLogo className="size-8 shrink-0" />
          <span className="site-brand-name">鸿渐Space</span>
        </Link>
        <nav className="site-nav hidden items-center gap-0.5 lg:flex">
          {mainNav.map((item) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} className="site-nav-link">{item.label}</Link>)}
          <div className="group relative">
            <button type="button" className="site-nav-link site-nav-menu" aria-expanded={columnsOpen} aria-controls="desktop-columns" onClick={() => setColumnsOpen(open => !open)} onKeyDown={event => { if (event.key === 'Escape') setColumnsOpen(false) }}>栏目⌄</button>
            <div id="desktop-columns" hidden={!columnsOpen} className="site-nav-dropdown absolute right-0 top-full z-50 min-w-[150px] p-1.5">
              {subNav.map((item) => <Link key={item.href} href={item.href} onClick={() => setColumnsOpen(false)} className="site-nav-dropdown-link block rounded-sm px-3 py-1.5 text-sm">{item.label}</Link>)}
            </div>
          </div>
        </nav>
        <div className="site-header-actions flex items-center gap-1">
          <Link href="/search" aria-label="搜索文章" className="site-icon-button"><Search size={16} /></Link>
          <a href="/rss.xml" aria-label="RSS 订阅" className="site-icon-button"><Rss size={16} /></a>
          <button onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? '关闭导航菜单' : '打开导航菜单'} aria-expanded={isOpen} className="site-icon-button lg:hidden">{isOpen ? <X size={17} /> : <Menu size={17} />}</button>
        </div>
      </div>
      {isOpen && <div className="site-mobile-nav px-4 py-3 lg:hidden"><nav className="flex flex-col gap-1">{[...mainNav, ...subNav].map((item) => <Link key={item.href} href={item.href} onClick={() => setIsOpen(false)} className="site-mobile-link rounded-sm px-3 py-2 text-sm">{item.label}</Link>)}</nav></div>}
    </header>
  )
}
