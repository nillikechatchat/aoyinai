'use client'

import { Pause, Play, Square, Volume2 } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { detectTextLocale, getLocale, languageMatches, type Locale } from '@/lib/i18n/locales'
import { useI18n } from '@/lib/i18n/provider'
import { getSpeechText, getLocalizedPost, hasPostTranslation, loadPostTranslation } from '@/lib/post-localization'
import type { Post } from '@/lib/posts'
import {
  createSpeechWindow,
  isSpeechPaused,
  pauseSpeech,
  readText,
  resumeSpeech,
  selectSpeechVoice,
  stopSpeech,
  type SpeechVoice,
} from '@/lib/speech'

interface SpeechTranslation {
  title?: string
  description?: string
  content?: string
}

export function ArticleSpeech({ post }: { post: Post }) {
  const { locale, t } = useI18n()
  const [voices, setVoices] = useState<SpeechVoice[]>([])
  const [voiceName, setVoiceName] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing' | 'paused' | 'error' | 'unsupported'>('idle')
  const [message, setMessage] = useState('')
  const [progress, setProgress] = useState(0)
  const [checkedResourceLocale, setCheckedResourceLocale] = useState<string>()
  const [playbackLocale, setPlaybackLocale] = useState<Locale>(locale)
  const request = useRef(0)
  const textLength = useRef(0)

  const localized = useMemo(() => getLocalizedPost(post, locale), [post, locale])
  const originalLocale = detectTextLocale(post.content)
  const resourceLocale = locale.startsWith('en-') ? 'en-US' : locale
  const [loadedTranslation, setLoadedTranslation] = useState<{ resourceLocale: string; value?: SpeechTranslation }>()
  const translation = loadedTranslation?.resourceLocale === resourceLocale ? loadedTranslation.value : undefined
  const translationPending = resourceLocale !== 'zh-CN' && hasPostTranslation(post, resourceLocale) && checkedResourceLocale !== resourceLocale
  const hasTranslation = locale === 'zh-CN' || Boolean(translation?.content) || Boolean(localized.content !== post.content)
  const speechLocale = hasTranslation ? locale : originalLocale
  const availableVoices = useMemo(
    () => voices.filter(voice => languageMatches(voice.lang, speechLocale)
      || voice.lang.replace(/_/g, '-').toLowerCase().split('-')[0] === speechLocale.toLowerCase().split('-')[0]),
    [voices, speechLocale],
  )
  const selectedVoice = availableVoices.find(voice => voice.name === voiceName)
    ?? selectSpeechVoice(availableVoices, speechLocale)
  const displayLocale = status === 'idle' && progress === 0 ? speechLocale : playbackLocale

  useEffect(() => {
    const speechWindow = createSpeechWindow()
    if (!speechWindow) {
      setStatus('unsupported')
      setMessage(t('speechUnsupported'))
      return
    }
    const load = () => setVoices(speechWindow.speechSynthesis.getVoices().map(voice => ({
      name: voice.name,
      lang: voice.lang,
      voiceURI: voice.voiceURI,
      localService: voice.localService,
      default: voice.default,
    })))
    load()
    speechWindow.speechSynthesis.addEventListener('voiceschanged', load)
    return () => {
      speechWindow.speechSynthesis.removeEventListener('voiceschanged', load)
      stopSpeech()
    }
  }, [t])

  useEffect(() => {
    request.current += 1
    stopSpeech()
    setStatus(createSpeechWindow() ? 'idle' : 'unsupported')
    setProgress(0)
    setMessage('')
    setPlaybackLocale(locale)
    setCheckedResourceLocale(undefined)
  }, [locale])

  useEffect(() => {
    let current = true
    loadPostTranslation(post, locale).then(value => {
      if (!current) return
      setLoadedTranslation({ resourceLocale, value })
      setCheckedResourceLocale(resourceLocale)
    }).catch(() => {
      if (current) setCheckedResourceLocale(resourceLocale)
    })
    return () => { current = false }
  }, [locale, post, resourceLocale])

  function stop() {
    request.current += 1
    stopSpeech()
    setStatus('idle')
    setProgress(0)
    setMessage('')
  }

  function getSpeechInput(): { text: string; originalText: string; translated: boolean; contentLocale: Locale } {
    const loaded = translation?.content ? translation : undefined
    const originalText = getSpeechText(`${post.title}\n${post.description}\n${post.content}`)
    if (loaded?.content) {
      return {
        text: getSpeechText(`${loaded.title || localized.title}\n${loaded.description || localized.description}\n${loaded.content}`),
        originalText,
        translated: true,
        contentLocale: locale,
      }
    }
    return { text: originalText, originalText, translated: locale === originalLocale, contentLocale: originalLocale }
  }

  function start() {
    if (translationPending) return
    const input = getSpeechInput()
    const id = ++request.current
    if (!input.text || id !== request.current) return
    const requestedLocale = input.contentLocale
    let activeLocale = requestedLocale
    let speechText = input.text
    let activeVoice = selectedVoice ?? selectSpeechVoice(voices, requestedLocale)
    let notice = input.translated ? '' : t('originalFallback')
    if (!activeVoice && originalLocale !== requestedLocale) {
      activeVoice = selectSpeechVoice(voices, originalLocale)
      if (activeVoice) {
        activeLocale = originalLocale
        speechText = input.originalText
        notice = t('originalFallback')
      }
    }
    if (!activeVoice) {
      setStatus('idle')
      setMessage(t('installVoice', { language: getLocale(requestedLocale).label }))
      return
    }
    setPlaybackLocale(activeLocale)
    textLength.current = speechText.length
    setProgress(0)
    setStatus('loading')
    setMessage(notice)

    if (!createSpeechWindow() || typeof window.SpeechSynthesisUtterance !== 'function') {
      setStatus('unsupported')
      setMessage(t('speechUnsupported'))
      return
    }
    const started = readText(speechText, activeLocale, activeVoice, {
      onStart: () => {
        if (id === request.current) setStatus('playing')
      },
      onEnd: () => {
        if (id !== request.current) return
        setStatus('idle')
        setProgress(100)
      },
      onError: () => {
        if (id !== request.current) return
        setStatus('error')
        setMessage(t('speechError'))
      },
      onBoundary: charIndex => {
        if (id === request.current && textLength.current) {
          setProgress(Math.min(100, Math.round(charIndex / textLength.current * 100)))
        }
      },
    })
    if (!started) {
      setStatus('unsupported')
      setMessage(t('speechUnsupported'))
    } else if (id === request.current) {
      setStatus('playing')
    }
  }

  function togglePause() {
    if (isSpeechPaused()) {
      resumeSpeech()
      setStatus('playing')
    } else {
      pauseSpeech()
      setStatus('paused')
    }
  }

  return (
    <section className="article-speech" aria-label={t('readAloud')}>
      <div className="article-speech-controls">
        <button type="button" className="article-speech-primary" disabled={translationPending} aria-busy={translationPending} onClick={status === 'playing' || status === 'paused' ? togglePause : start}>
          {status === 'playing' ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          {status === 'playing' ? t('pause') : status === 'paused' ? t('resume') : t('readAloud')}
        </button>
        {(status === 'playing' || status === 'paused' || status === 'loading') && (
          <button type="button" className="article-speech-stop" onClick={stop} aria-label={t('stop')}>
            <Square size={15} aria-hidden="true" />{t('stop')}
          </button>
        )}
        <label className="article-speech-voice">
          <Volume2 size={16} aria-hidden="true" />
          <span className="sr-only">{t('selectVoice')}</span>
          <select value={selectedVoice?.name ?? ''} onChange={event => {
            stop()
            setVoiceName(event.target.value)
          }}>
            <option value="">{t('defaultVoice')}</option>
            {availableVoices.map(voice => <option key={voice.voiceURI} value={voice.name}>{voice.name} ({voice.lang})</option>)}
          </select>
        </label>
        <span className="article-speech-locale">{getLocale(displayLocale).country} · {getLocale(displayLocale).label}</span>
      </div>
      <div className="article-speech-progress" role="progressbar" aria-label={t('speechProgress')} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <span style={{ width: `${progress}%` }} />
      </div>
      {message && <p className="article-speech-message" role="status">{message}</p>}
      {translationPending && <p className="article-speech-message" role="status">{t('loadingContent')}</p>}
      {!translationPending && !selectedVoice && status === 'idle' && (
        <p className="article-speech-message">{t('installVoice', { language: getLocale(speechLocale).label })}</p>
      )}
      {!hasTranslation && <p className="article-speech-original">{t('originalLanguage', { language: getLocale(originalLocale).label })}</p>}
    </section>
  )
}
