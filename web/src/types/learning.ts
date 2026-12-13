export type LessonBlockKey = 'vocabulary' | 'grammar' | 'speaking' | 'practice' | 'review'

export interface LessonProgress {
  doneBlocks: LessonBlockKey[]
  quizScore?: number
  completedAt?: string
}

export interface SavedWord {
  id: string
  en: string
  vi: string
  definition: string
  example: string
  source: string
  addedAt: string
  /** Spaced-repetition box: index into REVIEW_INTERVALS. */
  box: number
  dueOn: string
  reviews: { at: string; remembered: boolean }[]
}

export interface InterviewAnswer {
  questionId: string
  text: string
  seconds: number
  selfChecks: string[]
}

export interface InterviewSession {
  id: string
  title: string
  startedAt: string
  finishedAt?: string
  questionIds: string[]
  answers: InterviewAnswer[]
}

export interface QuizResult {
  at: string
  kind: 'lesson' | 'vocabulary' | 'email' | 'reading'
  refId: string
  score: number
}

export interface WorkExperience {
  id: string
  company: string
  size: string
  role: string
  period: string
  duties: string[]
}

export interface CareerProfile {
  headline: string
  summary: string
  experiences: WorkExperience[]
  skills: string[]
  software: string[]
  achievements: string[]
  education: string
  languages: string[]
  targetRole: string
}

export interface LearnerSettings {
  displayName: string
  level: string
  dailyMinutes: number
  startedOn: string | null
  speechRate: number
  accent: string
}

export interface LearnerState {
  settings: LearnerSettings
  profile: CareerProfile
  cvFile: { name: string; size: number; selectedAt: string } | null
  lessons: Record<string, LessonProgress>
  courseItems: Record<string, string>
  simulations: Record<string, string>
  vocabulary: SavedWord[]
  sessions: InterviewSession[]
  quizzes: QuizResult[]
  /** Unfinished writing and exercise answers, keyed by task. */
  drafts: Record<string, string>
  /** Planned study minutes completed per day (yyyy-mm-dd). */
  activity: Record<string, number>
}
