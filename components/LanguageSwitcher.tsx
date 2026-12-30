'use client'

import { Check, ChevronDown, Globe2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/lib/i18n/provider'
import { getLocale, locales, type Locale } from '@/lib/i18n/locales'

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useI18n()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)
  const current = getLocale(locale)

  useEffect(() => {
    if (!open) return

    function closeOutside(event: Event) {
      const target = event.target
      if (target instanceof Node && !root.current?.contains(target)) setOpen(false)
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }

    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  function choose(nextLocale: Locale) {
    setLocale(nextLocale)
    setOpen(false)
    button.current?.focus()
  }

  return (
    <div ref={root} className={`language-switcher ${className}`} data-open={open}>
      <button
        ref={button}
        type="button"
        className="language-switcher-trigger"
        aria-label={t('changeLanguage')}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls="language-options"
        onClick={() => setOpen(value => !value)}
        onKeyDown={event => {
          if (event.key === 'ArrowDown') {
            event.preventDefault()
            setOpen(true)
            requestAnimationFrame(() => root.current?.querySelector<HTMLButtonElement>('[role="option"][aria-selected="true"]')?.focus())
          }
        }}
      >
        <Globe2 aria-hidden="true" size={18} />
        <span>{current.shortLabel}</span>
        <span className="language-switcher-country">{current.country}</span>
        <ChevronDown aria-hidden="true" size={14} />
      </button>
      {open && (
        <div
          id="language-options"
          className="language-switcher-menu"
          role="listbox"
          aria-label={t('language')}
          onKeyDown={event => {
            if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
              event.preventDefault()
              const options = Array.from(root.current?.querySelectorAll<HTMLButtonElement>('[role="option"]') ?? [])
              const index = options.indexOf(document.activeElement as HTMLButtonElement)
              const next = event.key === 'ArrowDown'
                ? (index + 1) % options.length
                : (index - 1 + options.length) % options.length
              options[next]?.focus()
            }
          }}
        >
          <p className="language-switcher-title">{t('language')}</p>
          {locales.map(option => (
            <button
              key={option.code}
              type="button"
              role="option"
              aria-selected={locale === option.code}
              className="language-switcher-option"
              onClick={() => choose(option.code)}
            >
              <span className="language-switcher-code">{option.country}</span>
              <span>{option.label}</span>
              {locale === option.code && <Check aria-hidden="true" size={16} />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
