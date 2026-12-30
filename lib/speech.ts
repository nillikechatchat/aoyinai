import { normalizeLanguageTag, type Locale } from './i18n/locales'

let speechGeneration = 0

export interface SpeechVoice {
  name: string
  lang: string
  voiceURI: string
  localService: boolean
  default: boolean
}

export function selectSpeechVoice(voices: SpeechVoice[], locale: Locale): SpeechVoice | null {
  const exact = voices.filter(voice => voice.lang.replace(/_/g, '-').toLowerCase() === locale.toLowerCase())
  const matching = exact.length ? exact : voices.filter(voice => {
    const voiceLanguage = normalizeLanguageTag(voice.lang).split('-')[0]
    return voiceLanguage === normalizeLanguageTag(locale).split('-')[0]
  })
  if (!matching.length) return null
  return matching.find(voice => voice.lang.replace(/_/g, '-').toLowerCase() === locale.toLowerCase())
    ?? matching.find(voice => voice.localService && voice.default)
    ?? matching.find(voice => voice.localService)
    ?? matching.find(voice => voice.default)
    ?? matching[0]
}

export function splitSpeechText(text: string, limit = 260): string[] {
  const normalized = text.replace(/\s+/g, ' ').trim()
  if (!normalized) return []
  const sentences = normalized.match(/[^.!?。！？]+[.!?。！？]*|[^.!?。！？]+$/g) ?? [normalized]
  const chunks: string[] = []
  let current = ''
  for (const sentence of sentences) {
    const value = sentence.trim()
    if (!value) continue
    if (value.length > limit) {
      if (current) {
        chunks.push(current)
        current = ''
      }
      let remaining = value
      while (remaining.length > limit) {
        const space = remaining.lastIndexOf(' ', limit)
        const boundary = space > limit * 0.6 ? space : limit
        chunks.push(remaining.slice(0, boundary).trim())
        remaining = remaining.slice(boundary).trimStart()
      }
      if (remaining) chunks.push(remaining)
      continue
    }
    if (`${current} ${value}`.trim().length > limit) {
      chunks.push(current)
      current = value
    } else {
      current = `${current} ${value}`.trim()
    }
  }
  if (current) chunks.push(current)
  return chunks
}

export function createSpeechWindow(): Window | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  return window
}

function synthesisApi(): SpeechSynthesis | null {
  return createSpeechWindow()?.speechSynthesis ?? null
}

function nativeVoice(speechWindow: Window | null, voice: SpeechVoice | null): SpeechSynthesisVoice | null {
  if (!speechWindow || !voice) return null
  const voices = speechWindow.speechSynthesis.getVoices()
  return voices.find(candidate => candidate.voiceURI === voice.voiceURI)
    ?? voices.find(candidate => candidate.name === voice.name
      && normalizeLanguageTag(candidate.lang) === normalizeLanguageTag(voice.lang))
    ?? null
}

export function readText(
  text: string,
  locale: Locale,
  voice: SpeechVoice | null,
  callbacks: {
    onEnd?: () => void
    onError?: () => void
    onBoundary?: (charIndex: number) => void
    onStart?: () => void
  } = {},
): boolean {
  const speechWindow = createSpeechWindow()
  if (!speechWindow || typeof window.SpeechSynthesisUtterance !== 'function') return false

  stopSpeech()
  const generation = speechGeneration
  const chunks = splitSpeechText(text)
  let index = 0
  let offset = 0

  function speakNext() {
    if (generation !== speechGeneration) return
    if (index >= chunks.length) {
      callbacks.onEnd?.()
      return
    }
    const chunk = chunks[index]
    const utterance = new window.SpeechSynthesisUtterance(chunk)
    utterance.lang = voice?.lang ?? locale
    utterance.voice = nativeVoice(speechWindow, voice)
    utterance.rate = 0.95
    utterance.onstart = callbacks.onStart ?? null
    utterance.onend = () => {
      offset += chunk.length + 1
      index += 1
      window.setTimeout(speakNext, 30)
    }
    utterance.onerror = event => {
      if (event.error !== 'canceled' && event.error !== 'interrupted') callbacks.onError?.()
    }
    utterance.onboundary = event => callbacks.onBoundary?.(offset + event.charIndex)
    synthesisApi()?.speak(utterance)
  }

  speakNext()
  return true
}

export function stopSpeech(): void {
  speechGeneration += 1
  synthesisApi()?.cancel()
}

export function pauseSpeech(): void {
  synthesisApi()?.pause()
}

export function resumeSpeech(): void {
  synthesisApi()?.resume()
}

export function isSpeechPaused(): boolean {
  return synthesisApi()?.paused ?? false
}
