import { ArrowRight, Check } from 'lucide-react'
import { useMemo } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { ContentGate } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { ALL_LESSON_IDS, buildDailyLesson, LESSON_BLOCKS, nextLessonId, parseLessonId } from '@/data/roadmap'
import { LessonBlock } from '@/features/lesson/LessonBlock'
import { actions, useLearner } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { LearningContent } from '@/types/content'
import type { LessonBlockKey } from '@/types/learning'

export default function LessonPage() {
  const { lessonId } = useParams()
  const { lessons } = useLearner()
  if (!lessonId) {
    const next = nextLessonId(lessons)
    return <Navigate to={next ? `/lessons/${next}` : '/roadmap'} replace />
  }
  const position = parseLessonId(lessonId)
  if (!position) return <Navigate to="/roadmap" replace />
  return <ContentGate>{(content) => <LessonView key={lessonId} content={content} week={position.week} day={position.day} />}</ContentGate>
}

function LessonView({ content, week, day }: { content: LearningContent; week: number; day: number }) {
  const lesson = useMemo(() => buildDailyLesson(content, week, day), [content, week, day])
  const progress = useLearner().lessons[lesson.id]
  const done = progress?.doneBlocks ?? []
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const firstOpen = LESSON_BLOCKS.find((block) => !done.includes(block.key))?.key ?? 'vocabulary'
  const active = LESSON_BLOCKS.find((block) => block.key === params.get('block'))?.key ?? firstOpen
  const index = LESSON_BLOCKS.findIndex((block) => block.key === active)
  const block = LESSON_BLOCKS[index]
  const following = LESSON_BLOCKS[index + 1]
  const nextLesson = ALL_LESSON_IDS[ALL_LESSON_IDS.indexOf(lesson.id) + 1]

  const open = (key: LessonBlockKey) => {
    setParams({ block: key }, { replace: true })
    window.scrollTo(0, 0)
  }
  const finish = (score?: number) => {
    actions.completeBlock(lesson.id, active, block.minutes, LESSON_BLOCKS.length, score)
    if (following) open(following.key)
    // Pin the last block, otherwise the page would jump to the first unfinished one.
    else setParams({ block: active }, { replace: true })
  }

  return (
    <>
      <PageHeader back={{ to: '/roadmap', label: 'Lộ trình' }} title={lesson.title} subtitle={`Tuần ${week}, ngày ${day}. ${lesson.titleVi}`} />

      <nav aria-label="Các phần của bài" className="-mx-4 mb-5 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        <ol className="flex min-w-max gap-2 p-1 sm:min-w-0">
          {LESSON_BLOCKS.map((item) => (
            <li key={item.key} className="sm:flex-1">
              <button
                type="button"
                aria-current={item.key === active ? 'step' : undefined}
                onClick={() => open(item.key)}
                className={cn(
                  'flex h-full min-h-12 w-full items-center gap-2 rounded-xl border px-3.5 py-2 text-left text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  item.key === active ? 'border-primary bg-primary text-primary-foreground' : 'bg-card hover:border-ring',
                )}
              >
                <span className="flex-1">
                  <span className="block font-semibold">{item.titleVi}</span>
                  <span className="block text-xs opacity-80">{item.minutes} phút</span>
                </span>
                {done.includes(item.key) && <Check className="size-4 shrink-0" aria-label="Đã xong" />}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <LessonBlock key={active} lesson={lesson} block={active} onFinishQuiz={finish} />

      {active !== 'review' && (
        <div className="mt-5 flex justify-end">
          <Button size="lg" className="w-full sm:w-auto" onClick={() => finish()}>
            {done.includes(active) ? 'Phần tiếp theo' : 'Xong phần này'} <ArrowRight aria-hidden />
          </Button>
        </div>
      )}

      {active === 'review' && done.includes('review') && (
        <section className="mt-5 rounded-2xl bg-success-soft p-6" role="status">
          <h2 className="text-lg font-semibold text-success">{progress?.completedAt ? 'Bạn đã hoàn thành bài này' : 'Đã lưu kết quả kiểm tra'}</h2>
          <p className="mt-1">
            Điểm kiểm tra cao nhất: <b>{progress?.quizScore ?? 0}%</b>.
            {!progress?.completedAt && ` Còn ${LESSON_BLOCKS.length - done.length} phần chưa xong.`}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {!progress?.completedAt && <Button onClick={() => open(firstOpen)}>Học phần còn thiếu</Button>}
            {progress?.completedAt && nextLesson && <Button onClick={() => navigate(`/lessons/${nextLesson}`)}>Bài tiếp theo</Button>}
            <Button variant="outline" asChild>
              <Link to="/">Về Dashboard</Link>
            </Button>
          </div>
        </section>
      )}
    </>
  )
}
