import type { DailyLesson } from '@/data/roadmap'
import { seededShuffle } from '@/lib/random'
import type { Bilingual, ChoiceExercise, Exercise } from '@/types/content'

export function meaningQuestion(word: Bilingual, pool: Bilingual[], seed: string): ChoiceExercise {
  const others = [...new Set(pool.map((item) => item.vi))].filter((vi) => vi !== word.vi)
  const options = seededShuffle([word.vi, ...seededShuffle(others, `${seed}:${word.en}`).slice(0, 3)], `${word.en}:${seed}`)
  return { type: 'choice', prompt: `"${word.en}" nghĩa là gì?`, options, answer: options.indexOf(word.vi), explainVi: `${word.en} = ${word.vi}` }
}

/** Five vocabulary questions and up to three grammar questions that were not used in today's grammar block. */
export function buildReviewQuiz(lesson: DailyLesson): Exercise[] {
  const words = seededShuffle(lesson.vocabulary, lesson.id).slice(0, 5).map((word) => meaningQuestion(word, lesson.vocabulary, lesson.id))
  const fresh = lesson.grammar.exercises.filter((exercise) => !lesson.grammarExercises.includes(exercise))
  return [...words, ...seededShuffle(fresh, lesson.id).slice(0, 3)]
}
