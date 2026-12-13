import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { DAYS_PER_WEEK, lessonId, parseLessonId, ROADMAP, TOTAL_LESSONS } from '@/data/roadmap'
import { WeekChart } from '@/features/dashboard/WeekChart'
import { formatDateTime, studyStreak } from '@/lib/date'
import { learnerStats } from '@/lib/stats'
import { useLearner } from '@/lib/store'
import type { QuizResult } from '@/types/learning'

const KIND: Record<QuizResult['kind'], string> = { lesson: 'Kiểm tra bài', vocabulary: 'Từ vựng', email: 'Đọc email', reading: 'Đọc văn bản' }

function quizLabel(quiz: QuizResult) {
  const position = quiz.kind === 'lesson' ? parseLessonId(quiz.refId) : null
  return position ? `${KIND.lesson}: tuần ${position.week}, ngày ${position.day}` : KIND[quiz.kind]
}

export default function ProgressPage() {
  const state = useLearner()
  const stats = learnerStats(state)
  const minutes = Object.values(state.activity).reduce((sum, n) => sum + n, 0)
  const figures = [
    { label: 'Bài hoàn thành', value: `${stats.completedLessons}/${TOTAL_LESSONS}` },
    { label: 'Giờ học', value: (minutes / 60).toLocaleString('vi-VN', { maximumFractionDigits: 1 }) },
    { label: 'Chuỗi ngày', value: studyStreak(state.activity) },
    { label: 'Từ nhớ lâu', value: `${stats.strongWords}/${state.vocabulary.length}` },
  ]
  return (
    <>
      <PageHeader title="Learning Progress" subtitle="Giờ học tính theo thời lượng kế hoạch của các phần đã xong." />
      <div className="space-y-5">
        <Panel>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-4">
            {figures.map((figure) => (
              <div key={figure.label} className="flex flex-col-reverse">
                <dt className="text-sm text-muted-foreground">{figure.label}</dt>
                <dd className="text-3xl font-bold tabular-nums">{figure.value}</dd>
              </div>
            ))}
          </dl>
        </Panel>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <Panel title="Tuần này">
            <WeekChart activity={state.activity} target={state.settings.dailyMinutes} />
          </Panel>
          <Panel title="Điểm gần đây">
            {state.quizzes.length ? (
              <ul className="-my-2.5 divide-y">
                {state.quizzes
                  .slice(-6)
                  .reverse()
                  .map((quiz) => (
                    <li key={quiz.at} className="flex items-center justify-between gap-4 py-2.5">
                      <span>
                        {quizLabel(quiz)}
                        <span className="block text-sm text-muted-foreground">{formatDateTime(quiz.at)}</span>
                      </span>
                      <b className="tabular-nums">{quiz.score}%</b>
                    </li>
                  ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">Chưa có điểm. Làm phần “Ôn và kiểm tra” ở cuối mỗi bài học.</p>
            )}
          </Panel>
        </div>
        <Panel title="Theo tuần trong lộ trình">
          <ul className="space-y-4">
            {ROADMAP.map((week) => {
              const done = Array.from({ length: DAYS_PER_WEEK }, (_, i) => lessonId(week.week, i + 1)).filter((id) => state.lessons[id]?.completedAt).length
              return (
                <li key={week.week} className="grid items-center gap-x-4 gap-y-1.5 sm:grid-cols-[1fr_12rem_2.5rem]">
                  <Link to="/roadmap" className="underline-offset-4 hover:underline">
                    {week.week}. {week.titleVi}
                  </Link>
                  <ProgressBar value={done} max={DAYS_PER_WEEK} label={`Tuần ${week.week}`} />
                  <span className="hidden text-right text-sm tabular-nums sm:block">{done}/7</span>
                </li>
              )
            })}
          </ul>
        </Panel>
      </div>
    </>
  )
}
