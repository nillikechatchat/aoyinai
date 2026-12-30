'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Feather, Menu, PenLine, X, Search, Rss } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { siteConfig } from '@/lib/site'
import { useI18n } from '@/lib/i18n/provider'
import { getCategoryMeta } from '@/lib/categories'
import { LanguageSwitcher } from './LanguageSwitcher'

const draftKey = 'hongjian:sky-note:v1'

function Brand() {
  const { t } = useI18n()
  return (
    <>
      <Feather aria-hidden="true" />
      <span><b>{siteConfig.name}</b><small>{t('siteTagline')}</small></span>
    </>
  )
}

function SkyHeader() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const [message, setMessage] = useState(() => t('privacyLocal'))
  const toggle = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const note = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (open) firstLink.current?.focus()
  }, [open])

  useEffect(() => {
    setMessage(note.current?.value ? t('noteSaved') : t('privacyLocal'))
  }, [t])

  function openNote() {
    setOpen(false)
    if (!note.current) return
    try {
      note.current.value = localStorage.getItem(draftKey) ?? ''
      setMessage(note.current.value ? t('noteSaved') : t('privacyLocal'))
    } catch {
      setMessage(t('noteReadError'))
    }
    dialog.current?.showModal()
    note.current.focus()
  }

  function saveNote() {
    if (!note.current) return
    try {
      localStorage.setItem(draftKey, note.current.value)
      setMessage(t('noteSaved') + ' ' + t('privacyLocal'))
    } catch {
      setMessage(t('noteReadError'))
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
      <nav id="sky-nav" className="sky-nav" aria-label={t('footerNav')} onClick={() => setOpen(false)}>
        <Link href="/" aria-current="page" ref={firstLink}>{t('home')}</Link>
        <Link href="/blog">{t('articles')}</Link>
        <Link href="/explore">{t('explore')}</Link>
        <Link href="/about">{t('about')}</Link>
        <Link href="/search">{t('search')}</Link>
      </nav>
      <div className="site-language-slot"><LanguageSwitcher /></div>
      <button type="button" className="sky-note" aria-label={t('writeNote')} aria-haspopup="dialog" onClick={openNote}>
        <PenLine aria-hidden="true" size={16} /><span>{t('writeNote')}</span>
      </button>
      <button type="button" className="sky-menu-toggle" ref={toggle} aria-expanded={open}
        aria-label={open ? t('closeMenu') : t('openMenu')} aria-controls="sky-nav" onClick={() => setOpen(value => !value)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <dialog ref={dialog} className="sky-dialog" aria-labelledby="sky-note-title">
        <header>
          <h2 id="sky-note-title">{t('noteTitle')}</h2>
          <button type="button" aria-label={t('close')} onClick={() => dialog.current?.close()}><X size={20} /></button>
        </header>
        <label htmlFor="sky-draft">{t('noteTitle')}</label>
        <textarea id="sky-draft" ref={note} rows={6} aria-describedby="sky-note-status" onChange={() => setMessage(t('privacyLocal'))} />
        <p role="status" id="sky-note-status">{message}</p>
        <button type="button" className="sky-button" onClick={saveNote}>{t('saveDraft')}</button>
      </dialog>
    </header>
  )
}

export function Header() {
  const pathname = usePathname()
  return pathname === '/' ? <SkyHeader /> : <InnerHeader key={pathname} pathname={pathname} />
}

function InnerHeader({ pathname }: { pathname: string }) {
  const { locale, t } = useI18n()
  const [open, setOpen] = useState<'columns' | 'mobile' | null>(null)
  const nav = useRef<HTMLElement>(null)
  const mobileToggle = useRef<HTMLButtonElement>(null)
  const columnsToggle = useRef<HTMLButtonElement>(null)
  const navItems = [
    { href: '/', label: t('home') },
    { href: '/explore', label: t('explore') },
    { href: '/blog', label: t('articles') },
    { href: '/stats', label: t('stats') },
    { href: '/archives', label: t('archives') },
    { href: '/tags', label: t('tags') },
    { href: '/about', label: t('about') },
  ]
  const categorySlugs = ['tutorials', 'market', 'majors', 'events', 'hackathons', 'cloud-deals', 't-agent', 'inspiration']

  useEffect(() => {
    if (!open) return
    if (open === 'mobile') nav.current?.querySelector('a')?.focus()

    function closeOutside(event: Event) {
      const target = event.target
      if (target instanceof Element && target.closest('.language-switcher')) return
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
        <nav ref={nav} id="site-nav" className="site-nav" aria-label={t('footerNav')} data-mobile-open={open === 'mobile'}>
          {navItems.map(({ href, label }) => (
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
              {t('columns')}<span aria-hidden="true" />
            </button>
            <span className="site-columns-title">{t('columns')}</span>
            <div id="site-columns" className="site-nav-dropdown">
              {categorySlugs.map(slug => (
                <Link key={slug} href={`/categories/${slug}`} className="site-nav-dropdown-link" onClick={() => setOpen(null)}
                  aria-current={pathname === `/categories/${slug}` ? 'page' : undefined}>
                  {getCategoryMeta(slug, locale).label}
                </Link>
              ))}
            </div>
          </div>
        </nav>
        <div className="site-header-actions">
          <LanguageSwitcher />
          <Link href="/search" aria-label={t('searchArticles')} className="site-icon-button" aria-current={pathname === '/search' ? 'page' : undefined}>
            <Search aria-hidden="true" size={19} />
          </Link>
          <a href="/rss.xml" aria-label={t('rssSubscribe')} className="site-icon-button"><Rss aria-hidden="true" size={18} /></a>
          <button ref={mobileToggle} type="button" className="site-icon-button site-menu-toggle" aria-controls="site-nav"
            aria-label={open === 'mobile' ? t('closeMenu') : t('openMenu')} aria-expanded={open === 'mobile'}
            onClick={() => setOpen(open === 'mobile' ? null : 'mobile')}>
            {open === 'mobile' ? <X aria-hidden="true" size={21} /> : <Menu aria-hidden="true" size={21} />}
          </button>
        </div>
      </div>
    </header>
  )
}
