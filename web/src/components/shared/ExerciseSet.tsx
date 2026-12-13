import { Check, RotateCcw, X } from 'lucide-react'
import { useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { seededShuffle } from '@/lib/random'
import { useDraft } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { ChoiceExercise, Exercise, OrderExercise } from '@/types/content'

/** Saved per exercise: chosen option index, or the word order as token indexes plus a "checked" flag. */
type Answer = { choice: number } | { order: number[]; checked: boolean }
type Answers = Record<number, Answer>

function parseAnswers(raw: string): Answers {
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : {}
    return typeof parsed === 'object' && parsed !== null ? (parsed as Answers) : {}
  } catch {
    return {}
  }
}

const orderText = (exercise: OrderExercise, order: number[]) => {
  const tokens = exercise.sentence.split(' ')
  return order.map((index) => tokens[index]).join(' ')
}

const isAnswered = (answer: Answer | undefined) => Boolean(answer && ('choice' in answer || answer.checked))

const isCorrect = (exercise: Exercise, answer: Answer | undefined) => {
  if (!answer) return false
  if (exercise.type === 'choice') return 'choice' in answer && answer.choice === exercise.answer
  return 'order' in answer && orderText(exercise, answer.order) === exercise.sentence
}

interface Props {
  /** Answers are stored under this key, so a page reload keeps them. */
  storageKey: string
  exercises: Exercise[]
  finishLabel?: string
  onFinish?: (score: number) => void
}

export function ExerciseSet({ storageKey, exercises, finishLabel = 'Lưu kết quả', onFinish }: Props) {
  const [raw, setRaw] = useDraft(`exercise:${storageKey}`)
  const answers = useMemo(() => parseAnswers(raw), [raw])
  const setAnswer = (index: number, answer: Answer) => setRaw(JSON.stringify({ ...answers, [index]: answer }))
  const complete = exercises.every((_, index) => isAnswered(answers[index]))
  const correct = exercises.filter((exercise, index) => isCorrect(exercise, answers[index])).length
  const score = Math.round((correct / exercises.length) * 100)

  return (
    <div className="space-y-6">
      <ol className="space-y-7">
        {exercises.map((exercise, index) => (
          <li key={index}>
            {exercise.type === 'choice' ? (
              <Choice number={index + 1} exercise={exercise} answer={answers[index]} onAnswer={(answer) => setAnswer(index, answer)} />
            ) : (
              <Order number={index + 1} exercise={exercise} answer={answers[index]} onAnswer={(answer) => setAnswer(index, answer)} />
            )}
          </li>
        ))}
      </ol>
      {complete && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl bg-secondary px-4 py-3" role="status">
          <p className="mr-auto font-semibold">
            Đúng {correct}/{exercises.length} câu
          </p>
          <Button type="button" variant="outline" size="sm" onClick={() => setRaw('')}>
            <RotateCcw aria-hidden /> Làm lại
          </Button>
          {onFinish && (
            <Button type="button" size="sm" onClick={() => onFinish(score)}>
              {finishLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  )
}

function Verdict({ correct, children }: { correct: boolean; children: React.ReactNode }) {
  return (
    <p className={cn('mt-3 flex gap-2 text-sm', correct ? 'text-success' : 'text-destructive')} role="status">
      {correct ? <Check className="mt-0.5 size-4 shrink-0" aria-hidden /> : <X className="mt-0.5 size-4 shrink-0" aria-hidden />}
      <span>
        <b>{correct ? 'Đúng.' : 'Chưa đúng.'}</b> <span className="text-foreground/80">{children}</span>
      </span>
    </p>
  )
}

interface ItemProps<T> {
  number: number
  exercise: T
  answer: Answer | undefined
  onAnswer: (answer: Answer) => void
}

function Choice({ number, exercise, answer, onAnswer }: ItemProps<ChoiceExercise>) {
  const chosen = answer && 'choice' in answer ? answer.choice : null
  return (
    <fieldset>
      <legend className="mb-3 font-medium">
        {number}. {exercise.prompt}
      </legend>
      <div className="flex flex-col gap-2">
        {exercise.options.map((option, index) => (
          <button
            key={option}
            type="button"
            disabled={chosen !== null}
            aria-pressed={chosen === index}
            onClick={() => onAnswer({ choice: index })}
            className={cn(
              'min-h-11 rounded-xl border bg-card px-4 py-2.5 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
              chosen === null && 'hover:border-ring hover:bg-secondary/60',
              chosen !== null && index === exercise.answer && 'border-success bg-success-soft font-medium',
              chosen === index && index !== exercise.answer && 'border-destructive bg-destructive/5',
            )}
          >
            {option}
          </button>
        ))}
      </div>
      {chosen !== null && <Verdict correct={chosen === exercise.answer}>{exercise.explainVi}</Verdict>}
    </fieldset>
  )
}

function Order({ number, exercise, answer, onAnswer }: ItemProps<OrderExercise>) {
  const tokens = exercise.sentence.split(' ')
  const bank = useMemo(() => seededShuffle(exercise.sentence.split(' ').map((_, index) => index), exercise.sentence), [exercise.sentence])
  const order = answer && 'order' in answer ? answer.order : []
  const checked = Boolean(answer && 'order' in answer && answer.checked)
  const chip = 'min-h-10 rounded-lg border bg-card px-3 py-1.5 outline-none hover:border-ring focus-visible:ring-3 focus-visible:ring-ring/50'
  return (
    <div>
      <p className="mb-1 font-medium">{number}. Sắp xếp thành câu đúng</p>
      <p className="mb-3 text-sm text-muted-foreground">{exercise.vi}</p>
      <div className="flex min-h-14 flex-wrap items-center gap-2 rounded-xl border border-dashed bg-muted/50 p-2" aria-label="Câu của bạn">
        {order.map((index) => (
          <button key={index} type="button" disabled={checked} className={chip} onClick={() => onAnswer({ order: order.filter((x) => x !== index), checked: false })}>
            {tokens[index]}
          </button>
        ))}
        {!order.length && <span className="px-2 text-sm text-muted-foreground">Bấm từng từ bên dưới</span>}
      </div>
      {!checked && (
        <div className="mt-2 flex flex-wrap gap-2">
          {bank.filter((index) => !order.includes(index)).map((index) => (
            <button key={index} type="button" className={chip} onClick={() => onAnswer({ order: [...order, index], checked: false })}>
              {tokens[index]}
            </button>
          ))}
          {order.length === tokens.length && (
            <Button type="button" onClick={() => onAnswer({ order, checked: true })}>
              Kiểm tra
            </Button>
          )}
        </div>
      )}
      {checked && <Verdict correct={orderText(exercise, order) === exercise.sentence}>{exercise.sentence}</Verdict>}
    </div>
  )
}
