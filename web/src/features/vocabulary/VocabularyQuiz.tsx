import { BookA } from 'lucide-react'
import { useState } from 'react'
import { ExerciseSet } from '@/components/shared/ExerciseSet'
import { Panel } from '@/components/shared/Panel'
import { EmptyState } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { meaningQuestion } from '@/features/lesson/quiz'
import { shuffle } from '@/lib/random'
import { actions, useDraft } from '@/lib/store'
import type { ChoiceExercise } from '@/types/content'
import type { SavedWord } from '@/types/learning'

const MIN_WORDS = 4

function parseQuiz(raw: string): ChoiceExercise[] {
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? (parsed as ChoiceExercise[]) : []
  } catch {
    return []
  }
}

export function VocabularyQuiz({ words }: { words: SavedWord[] }) {
  // The generated questions are stored too, so saved answers still match after a reload.
  const [raw, setRaw] = useDraft('vocabulary-quiz')
  const [lastScore, setLastScore] = useState<number | null>(null)
  const exercises = parseQuiz(raw)

  if (new Set(words.map((word) => word.vi)).size < MIN_WORDS) {
    return (
      <EmptyState icon={BookA} title={`Cần ít nhất ${MIN_WORDS} từ để kiểm tra`}>
        Lưu thêm vài từ từ bài học rồi quay lại nhé.
      </EmptyState>
    )
  }

  const begin = () => {
    const seed = Date.now().toString(36)
    actions.setDraft('exercise:vocabulary-quiz', '')
    setRaw(JSON.stringify(shuffle(words).slice(0, 10).map((word) => meaningQuestion(word, words, seed))))
    window.scrollTo(0, 0)
  }

  if (!exercises.length) {
    return (
      <EmptyState icon={BookA} title={lastScore === null ? 'Kiểm tra nghĩa của từ' : `Bạn đúng ${lastScore}%`}>
        <p>{Math.min(10, words.length)} câu chọn từ sổ của bạn, khoảng 3 phút.</p>
        <Button onClick={begin}>{lastScore === null ? 'Bắt đầu' : 'Làm lượt mới'}</Button>
      </EmptyState>
    )
  }

  return (
    <Panel title={`Kiểm tra ${exercises.length} từ`}>
      <ExerciseSet
        storageKey="vocabulary-quiz"
        exercises={exercises}
        finishLabel="Lưu điểm"
        onFinish={(score) => {
          actions.addQuiz({ kind: 'vocabulary', refId: 'notebook', score })
          actions.setDraft('exercise:vocabulary-quiz', '')
          setLastScore(score)
          setRaw('')
        }}
      />
    </Panel>
  )
}
