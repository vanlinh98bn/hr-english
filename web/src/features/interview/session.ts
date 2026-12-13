import { QUESTION_GROUPS, type InterviewPreset } from '@/data/interview'
import { shuffle } from '@/lib/random'
import type { InterviewQuestion } from '@/types/content'
import type { InterviewSession } from '@/types/learning'

const INTRODUCTION_ID = 'q01'

function newSession(title: string, questionIds: string[]): InterviewSession {
  return { id: Date.now().toString(36), title, startedAt: new Date().toISOString(), questionIds, answers: [] }
}

/** Picks random questions, preferring those the learner has answered least. */
export function sessionFromPreset(preset: InterviewPreset, questions: InterviewQuestion[], history: InterviewSession[]): InterviewSession {
  const timesAnswered = (id: string) => history.reduce((sum, s) => sum + s.answers.filter((a) => a.questionId === id).length, 0)
  const picked = preset.plan.flatMap(([group, count]) =>
    shuffle(questions.filter((q) => q.group === group && !(preset.opensWithIntroduction && q.id === INTRODUCTION_ID)))
      .sort((a, b) => timesAnswered(a.id) - timesAnswered(b.id))
      .slice(0, count)
      .map((q) => q.id),
  )
  return newSession(preset.titleVi, preset.opensWithIntroduction ? [INTRODUCTION_ID, ...picked] : picked)
}

export function sessionFromQuestion(question: InterviewQuestion): InterviewSession {
  return newSession(`Luyện một câu: ${QUESTION_GROUPS[question.group].titleVi}`, [question.id])
}
