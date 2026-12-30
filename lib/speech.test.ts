import { afterEach, describe, expect, it, vi } from 'vitest'
import { readText, selectSpeechVoice, splitSpeechText, stopSpeech, type SpeechVoice } from './speech'

afterEach(() => vi.unstubAllGlobals())

const voices: SpeechVoice[] = [
  { name: 'US voice', lang: 'en-US', voiceURI: 'us', localService: true, default: false },
  { name: 'UK voice', lang: 'en-GB', voiceURI: 'uk', localService: true, default: false },
  { name: 'Chinese voice', lang: 'zh-CN', voiceURI: 'cn', localService: true, default: false },
  { name: 'Japanese voice', lang: 'ja-JP', voiceURI: 'jp', localService: true, default: false },
  { name: 'Korean voice', lang: 'ko-KR', voiceURI: 'kr', localService: true, default: false },
]

describe('speech support', () => {
  it('selects the voice that matches the current regional language', () => {
    expect(selectSpeechVoice(voices, 'en-US')?.name).toBe('US voice')
    expect(selectSpeechVoice(voices, 'en-GB')?.name).toBe('UK voice')
    expect(selectSpeechVoice(voices, 'zh-CN')?.name).toBe('Chinese voice')
    expect(selectSpeechVoice(voices, 'ja-JP')?.name).toBe('Japanese voice')
    expect(selectSpeechVoice(voices, 'ko-KR')?.name).toBe('Korean voice')
    expect(selectSpeechVoice(voices.filter(voice => voice.lang === 'zh-CN'), 'en-US')).toBeNull()
  })

  it('falls back to another regional voice of the same language', () => {
    const australian = { name: 'Australian voice', lang: 'en-AU', voiceURI: 'au', localService: true, default: false }
    expect(selectSpeechVoice([...voices, australian], 'en-US')?.name).toBe('US voice')
    expect(selectSpeechVoice([australian], 'en-US')?.name).toBe('Australian voice')
    expect(selectSpeechVoice([australian], 'en-GB')?.name).toBe('Australian voice')
  })

  it('splits long articles into bounded chunks without losing text', () => {
    const source = Array.from({ length: 100 }, (_, index) => `Sentence ${index} contains useful information.`).join(' ')
    const chunks = splitSpeechText(source, 120)
    expect(chunks.length).toBeGreaterThan(1)
    expect(chunks.every(chunk => chunk.length <= 120)).toBe(true)
    expect(chunks.join(' ').replace(/\s+/g, ' ')).toBe(source)
  })

  it('supports Japanese and Korean sentence boundaries', () => {
    const source = 'これは記事です。次の文です。 한국어 문장입니다. 다음 문장입니다.'
    const chunks = splitSpeechText(source, 14)
    expect(chunks.join('').replace(/\s/g, '')).toBe(source.replace(/\s/g, ''))
    expect(chunks.length).toBeGreaterThan(1)
  })

  it('does not skip text when splitting a sentence without punctuation', () => {
    const source = Array.from({ length: 30 }, (_, index) => `word${index}`).join(' ')
    const chunks = splitSpeechText(source, 45)
    expect(chunks.every(chunk => chunk.length <= 45)).toBe(true)
    expect(chunks.join(' ')).toBe(source)
  })

  it('passes the browser native voice object to speech synthesis', () => {
    const native = { name: 'US voice', lang: 'en-US', voiceURI: 'us', localService: true, default: true }
    const utterances: Array<{ voice: unknown }> = []
    class Utterance {
      text: string
      lang = ''
      voice: unknown = null
      onstart: (() => void) | null = null
      onend: (() => void) | null = null
      onerror: (() => void) | null = null
      onboundary: (() => void) | null = null
      constructor(text: string) {
        this.text = text
      }
    }
    vi.stubGlobal('window', {
      SpeechSynthesisUtterance: Utterance,
      speechSynthesis: {
        getVoices: () => [native],
        cancel: vi.fn(),
        speak: vi.fn((utterance: { voice: unknown }) => utterances.push(utterance)),
        pause: vi.fn(),
        resume: vi.fn(),
        paused: false,
      },
    })

    expect(readText('Hello world', 'en-US', voices[0])).toBe(true)
    expect(utterances[0]?.voice).toBe(native)
    stopSpeech()
  })
})
