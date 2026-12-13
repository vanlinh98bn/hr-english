import { useSyncExternalStore } from 'react'
import { initialProfile } from '@/data/profile'
import { addDays, toDayKey } from '@/lib/date'
import type { InterviewSession, LearnerSettings, LearnerState, LessonBlockKey, QuizResult, SavedWord } from '@/types/learning'

/**
 * Single-user app without accounts: all learner data lives in this browser's
 * localStorage. Components only touch the hooks and `actions` below.
 */
export const STORAGE_KEY = 'career-english:v1'
export const REVIEW_INTERVALS = [0, 1, 3, 7, 14, 30, 60]

export const defaultState: LearnerState = {
  settings: { displayName: 'Linh', level: 'Elementary', dailyMinutes: 60, startedOn: null, speechRate: 0.85, accent: 'en-US' },
  profile: initialProfile,
  cvFile: null,
  lessons: {},
  courseItems: {},
  simulations: {},
  vocabulary: [],
  sessions: [],
  quizzes: [],
  drafts: {},
  activity: {},
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

/** Accepts saved or imported data, ignoring fields whose basic shape is wrong. Returns null if unusable. */
export function parseState(raw: string | null): LearnerState | null {
  if (!raw) return null
  try {
    const data: unknown = JSON.parse(raw)
    if (!isRecord(data) || !isRecord(data.settings) || !isRecord(data.lessons)) return null
    const merged: Record<string, unknown> = { ...defaultState }
    for (const [key, fallback] of Object.entries(defaultState)) {
      const value = data[key]
      if (Array.isArray(fallback) ? Array.isArray(value) : isRecord(value)) merged[key] = value
    }
    merged.settings = { ...defaultState.settings, ...data.settings }
    merged.profile = { ...defaultState.profile, ...(isRecord(data.profile) ? data.profile : {}) }
    return merged as unknown as LearnerState
  } catch {
    return null
  }
}

function read(): LearnerState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    const parsed = parseState(raw)
    // Never silently overwrite data we could not read.
    if (raw && !parsed) localStorage.setItem(`${STORAGE_KEY}:unreadable`, raw)
    return parsed ?? defaultState
  } catch {
    return defaultState
  }
}

let state = read()
let saveFailed = false
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((listener) => listener())
}

function update(change: (current: LearnerState) => Partial<LearnerState>) {
  state = { ...state, ...change(state) }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    saveFailed = false
  } catch {
    saveFailed = true
  }
  notify()
}

// Keep several open tabs in step, so one tab never overwrites the other's progress.
window.addEventListener('storage', (event) => {
  if (event.key !== STORAGE_KEY) return
  state = read()
  notify()
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useLearner(): LearnerState {
  return useSyncExternalStore(subscribe, () => state)
}

export function useSaveFailed(): boolean {
  return useSyncExternalStore(subscribe, () => saveFailed)
}

/** A text field that survives page reloads. */
export function useDraft(key: string): [string, (text: string) => void] {
  const value = useSyncExternalStore(subscribe, () => state.drafts[key] ?? '')
  return [value, (text) => actions.setDraft(key, text)]
}

const withMinutes = (current: LearnerState, minutes: number) => {
  const today = toDayKey()
  return { ...current.activity, [today]: (current.activity[today] ?? 0) + minutes }
}

export function hasWord(words: SavedWord[], en: string): boolean {
  const key = en.trim().toLowerCase()
  return words.some((word) => word.en.trim().toLowerCase() === key)
}

export const actions = {
  updateSettings(patch: Partial<LearnerSettings>) {
    update((s) => ({ settings: { ...s.settings, ...patch } }))
  },
  updateProfile(profile: LearnerState['profile']) {
    update(() => ({ profile }))
  },
  setCvFile(cvFile: LearnerState['cvFile']) {
    update(() => ({ cvFile }))
  },
  setDraft(key: string, text: string) {
    update((s) => {
      const drafts = { ...s.drafts }
      if (text) drafts[key] = text
      else delete drafts[key]
      return { drafts }
    })
  },
  completeBlock(lessonId: string, block: LessonBlockKey, minutes: number, totalBlocks: number, quizScore?: number) {
    update((s) => {
      const previous = s.lessons[lessonId] ?? { doneBlocks: [] }
      const isNew = !previous.doneBlocks.includes(block)
      const doneBlocks = isNew ? [...previous.doneBlocks, block] : previous.doneBlocks
      return {
        settings: s.settings.startedOn ? s.settings : { ...s.settings, startedOn: toDayKey() },
        lessons: {
          ...s.lessons,
          [lessonId]: {
            doneBlocks,
            quizScore: quizScore === undefined ? previous.quizScore : Math.max(quizScore, previous.quizScore ?? 0),
            completedAt: previous.completedAt ?? (doneBlocks.length >= totalBlocks ? new Date().toISOString() : undefined),
          },
        },
        activity: isNew ? withMinutes(s, minutes) : s.activity,
      }
    })
  },
  completeCourseItem(itemId: string, minutes = 15) {
    update((s) =>
      s.courseItems[itemId]
        ? {}
        : { courseItems: { ...s.courseItems, [itemId]: new Date().toISOString() }, activity: withMinutes(s, minutes) },
    )
  },
  completeSimulation(id: string) {
    update((s) => ({
      simulations: { ...s.simulations, [id]: new Date().toISOString() },
      activity: s.simulations[id] ? s.activity : withMinutes(s, 5),
    }))
  },
  addQuiz(result: Omit<QuizResult, 'at'>) {
    update((s) => ({ quizzes: [...s.quizzes, { ...result, at: new Date().toISOString() }] }))
  },
  saveWord(word: Pick<SavedWord, 'en' | 'vi' | 'example' | 'source'> & { definition?: string }) {
    update((s) => {
      if (hasWord(s.vocabulary, word.en)) return {}
      const entry: SavedWord = {
        definition: '',
        ...word,
        id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        addedAt: new Date().toISOString(),
        box: 0,
        dueOn: toDayKey(),
        reviews: [],
      }
      return { vocabulary: [entry, ...s.vocabulary] }
    })
  },
  editWord(id: string, patch: Partial<Pick<SavedWord, 'en' | 'vi' | 'definition' | 'example'>>) {
    update((s) => ({ vocabulary: s.vocabulary.map((w) => (w.id === id ? { ...w, ...patch } : w)) }))
  },
  removeWord(id: string) {
    update((s) => ({ vocabulary: s.vocabulary.filter((w) => w.id !== id) }))
  },
  reviewWord(id: string, remembered: boolean) {
    update((s) => ({
      vocabulary: s.vocabulary.map((w) => {
        if (w.id !== id) return w
        const box = remembered ? Math.min(w.box + 1, REVIEW_INTERVALS.length - 1) : 0
        return { ...w, box, dueOn: addDays(toDayKey(), REVIEW_INTERVALS[box]), reviews: [...w.reviews, { at: new Date().toISOString(), remembered }] }
      }),
    }))
  },
  saveSession(session: InterviewSession) {
    update((s) => {
      const justFinished = session.finishedAt && !s.sessions.find((x) => x.id === session.id)?.finishedAt
      return {
        sessions: [session, ...s.sessions.filter((x) => x.id !== session.id)],
        activity: justFinished ? withMinutes(s, session.answers.length * 3) : s.activity,
      }
    })
  },
  removeSession(id: string) {
    update((s) => ({ sessions: s.sessions.filter((x) => x.id !== id) }))
  },
  replaceAll(next: LearnerState) {
    update(() => next)
  },
}

export function exportState(): string {
  return JSON.stringify(state, null, 2)
}
