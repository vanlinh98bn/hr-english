import { SELF_CHECKS } from '@/data/interview'
import { toDayKey } from '@/lib/date'
import type { InterviewSession, LearnerState } from '@/types/learning'

/** Share of self-check items the learner ticked, 0-100. This is self-assessment, not an AI score. */
export function sessionScore(session: InterviewSession): number | null {
  if (!session.answers.length) return null
  const ticked = session.answers.reduce((sum, answer) => sum + answer.selfChecks.length, 0)
  return Math.round((ticked / (session.answers.length * SELF_CHECKS.length)) * 100)
}

export function learnerStats(state: LearnerState) {
  const today = toDayKey()
  const finished = state.sessions.filter((session) => session.finishedAt)
  const scores = finished.map(sessionScore).filter((score) => score !== null)
  return {
    completedLessons: Object.values(state.lessons).filter((lesson) => lesson.completedAt).length,
    dueWords: state.vocabulary.filter((word) => word.dueOn <= today).length,
    /** Remembered often enough to wait two weeks or more. */
    strongWords: state.vocabulary.filter((word) => word.box >= 4).length,
    interviewCount: finished.length,
    interviewAverage: scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null,
  }
}
