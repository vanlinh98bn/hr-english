import { toast } from 'sonner'

export const ACCENTS = [
  { value: 'en-US', label: 'Mỹ (US)' },
  { value: 'en-GB', label: 'Anh (UK)' },
  { value: 'en-AU', label: 'Úc (AU)' },
  { value: 'en-IN', label: 'Ấn Độ (IN)' },
]

const sameLang = (voice: SpeechSynthesisVoice, accent: string) => voice.lang.replace('_', '-').toLowerCase() === accent.toLowerCase()

export function availableAccents(): string[] {
  if (!('speechSynthesis' in window)) return []
  const voices = speechSynthesis.getVoices()
  return ACCENTS.filter((accent) => voices.some((voice) => sameLang(voice, accent.value))).map((accent) => accent.value)
}

export function speak(text: string, options: { rate: number; accent: string; secondVoice?: boolean; onEnd?: () => void }) {
  if (!('speechSynthesis' in window)) {
    toast.error('Trình duyệt này không đọc được tiếng Anh. Hãy dùng Chrome, Edge hoặc Safari.')
    options.onEnd?.()
    return
  }
  speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = options.accent
  utterance.rate = options.rate
  const voices = speechSynthesis.getVoices().filter((voice) => /^en/i.test(voice.lang))
  const matching = voices.filter((voice) => sameLang(voice, options.accent))
  const pool = matching.length ? matching : voices
  const main = pool.find((voice) => /natural|google|aria|jenny|samantha/i.test(voice.name)) ?? pool[0]
  const voice = options.secondVoice ? (pool.find((candidate) => candidate !== main) ?? main) : main
  if (voice) utterance.voice = voice
  utterance.onend = () => options.onEnd?.()
  utterance.onerror = () => options.onEnd?.()
  speechSynthesis.speak(utterance)
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel()
}

export const toWords = (text: string) =>
  text.toLowerCase().replace(/[’‘`]/g, "'").replace(/(\d),(\d)/g, '$1$2').replace(/%/g, ' percent ').replace(/[^a-z0-9'\s]/g, ' ').split(/\s+/).filter(Boolean)

/** Marks which words of the target sentence were heard, using a longest common subsequence (order matters). */
export function compareSpeech(target: string, heard: string): { tokens: { text: string; matched: boolean }[]; score: number } {
  const tokens = target.split(/\s+/).filter(Boolean)
  const expected = tokens.flatMap((token, index) => toWords(token).map((word) => ({ word, index })))
  const actual = toWords(heard)
  const table = Array.from({ length: expected.length + 1 }, () => new Array<number>(actual.length + 1).fill(0))
  for (let i = expected.length - 1; i >= 0; i -= 1) {
    for (let j = actual.length - 1; j >= 0; j -= 1) {
      table[i][j] = expected[i].word === actual[j] ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1])
    }
  }
  const missed = new Set<number>()
  let i = 0
  let j = 0
  while (i < expected.length) {
    if (j < actual.length && expected[i].word === actual[j]) {
      i += 1
      j += 1
    } else if (j >= actual.length || table[i + 1][j] >= table[i][j + 1]) {
      missed.add(expected[i].index)
      i += 1
    } else {
      j += 1
    }
  }
  return {
    tokens: tokens.map((text, index) => ({ text, matched: !missed.has(index) })),
    score: expected.length ? Math.round((table[0][0] / expected.length) * 100) : 0,
  }
}
