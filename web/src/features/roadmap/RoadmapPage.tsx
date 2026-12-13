import { Check, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { ContentGate } from '@/components/shared/States'
import { dayTitle, DAYS_PER_WEEK, lessonId, nextLessonId, parseLessonId, ROADMAP, TOTAL_LESSONS } from '@/data/roadmap'
import { useLearner } from '@/lib/store'
import { cn } from '@/lib/utils'

export default function RoadmapPage() {
  const { lessons } = useLearner()
  const nextId = nextLessonId(lessons)
  const currentWeek = nextId ? parseLessonId(nextId)?.week : null

  return (
    <>
      <PageHeader title="Learning Roadmap" subtitle={`12 tuần, mỗi tuần 7 bài, mỗi bài 60 phút (${TOTAL_LESSONS} bài). Bạn có thể mở bất kỳ bài nào, ví dụ tuần 7 nếu sắp phỏng vấn.`} />
      <ContentGate>
        {(content) => (
          <ol className="space-y-3">
            {ROADMAP.map((week) => {
              const days = Array.from({ length: DAYS_PER_WEEK }, (_, i) => i + 1)
              const done = days.filter((day) => lessons[lessonId(week.week, day)]?.completedAt).length
              return (
                <li key={week.week}>
                  <details open={week.week === currentWeek} className="group/week rounded-2xl border bg-card open:shadow-sm">
                    <summary className="flex cursor-pointer list-none items-center gap-4 rounded-2xl p-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-5 [&::-webkit-details-marker]:hidden">
                      <span className={cn('grid size-11 shrink-0 place-items-center rounded-xl font-bold tabular-nums', done === DAYS_PER_WEEK ? 'bg-success-soft text-success' : week.week === currentWeek ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground')}>
                        {done === DAYS_PER_WEEK ? <Check className="size-5" aria-label="Đã xong" /> : week.week}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold text-balance">{week.title}</span>
                        <span className="block text-sm text-muted-foreground">{week.titleVi}</span>
                      </span>
                      <span className="text-sm text-muted-foreground tabular-nums">{done}/7</span>
                      <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/week:rotate-180" aria-hidden />
                    </summary>
                    <div className="border-t px-2 pt-4 pb-2 sm:px-3">
                      <p className="mb-2 px-3 text-sm">
                        <b>Cuối tuần bạn làm được:</b> {week.outcomeVi}
                      </p>
                      <ol>
                        {days.map((day) => {
                          const id = lessonId(week.week, day)
                          const info = dayTitle(content, week, day)
                          const progress = lessons[id]
                          return (
                            <li key={day}>
                              <Link to={`/lessons/${id}`} className={cn('flex items-center gap-3 rounded-xl px-3 py-2.5 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50', id === nextId && 'bg-secondary')}>
                                <span className={cn('w-14 shrink-0 text-sm font-medium', progress?.completedAt ? 'text-success' : 'text-muted-foreground')}>Ngày {day}</span>
                                <span className="min-w-0 flex-1">
                                  <span className="block font-medium">{info.title}</span>
                                  <span className="block text-sm text-muted-foreground">{info.titleVi}</span>
                                </span>
                                <span className="hidden text-sm text-muted-foreground sm:block">{info.focusVi}</span>
                                {progress?.completedAt ? (
                                  <Check className="size-4 shrink-0 text-success" aria-label="Đã xong" />
                                ) : progress?.doneBlocks.length ? (
                                  <span className="text-sm tabular-nums">{progress.doneBlocks.length}/5</span>
                                ) : null}
                              </Link>
                            </li>
                          )
                        })}
                      </ol>
                    </div>
                  </details>
                </li>
              )
            })}
          </ol>
        )}
      </ContentGate>
    </>
  )
}
