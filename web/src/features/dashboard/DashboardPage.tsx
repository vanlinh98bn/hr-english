import { ArrowRight, Check, Flame } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Panel } from '@/components/shared/Panel'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { ContentGate } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { dayTitle, LESSON_BLOCKS, nextLessonId, parseLessonId, ROADMAP, TOTAL_LESSONS } from '@/data/roadmap'
import { WeekChart } from '@/features/dashboard/WeekChart'
import { studyStreak, toDayKey } from '@/lib/date'
import { learnerStats } from '@/lib/stats'
import { useLearner } from '@/lib/store'
import { cn } from '@/lib/utils'

export function DashboardPage() {
  const state = useLearner()
  const { settings, activity, vocabulary } = state
  const stats = learnerStats(state)
  const streak = studyStreak(activity)
  const todayMinutes = activity[toDayKey()] ?? 0

  return (
    <div className="space-y-5">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Chào {settings.displayName || 'bạn'}</h1>
        <p className="mt-1.5 text-muted-foreground">
          Trình độ hiện tại: <b className="text-foreground">{settings.level}</b>. Mục tiêu mỗi ngày: <b className="text-foreground">{settings.dailyMinutes} phút</b>.
        </p>
      </header>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ContentGate>{(content) => <NextLesson content={content} />}</ContentGate>
        </div>
        <Panel title="Hôm nay" className="flex flex-col">
          <p className="text-4xl font-bold tabular-nums">
            {todayMinutes}
            <span className="text-base font-medium text-muted-foreground"> / {settings.dailyMinutes} phút</span>
          </p>
          <ProgressBar value={todayMinutes} max={settings.dailyMinutes} label="Số phút học hôm nay" className="mt-3" />
          <p className="mt-5 flex items-center gap-2 border-t pt-5">
            <Flame className={cn('size-5', streak ? 'text-warning' : 'text-muted-foreground')} aria-hidden />
            {streak ? (
              <span>
                Chuỗi học <b>{streak} ngày</b>
              </span>
            ) : (
              <span className="text-muted-foreground">Học một phần hôm nay để bắt đầu chuỗi ngày.</span>
            )}
          </p>
        </Panel>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Tuần này" hint="Phút học theo kế hoạch của các phần đã hoàn thành">
          <WeekChart activity={activity} target={settings.dailyMinutes} />
        </Panel>
        <Panel title="Kết quả học">
          <dl className="divide-y">
            <Row label="Bài đã hoàn thành" to="/progress" value={`${stats.completedLessons}/${TOTAL_LESSONS}`} />
            <Row label="Từ trong sổ" to="/vocabulary" value={String(vocabulary.length)} note={vocabulary.length ? `${stats.strongWords} từ đã nhớ lâu` : 'Lưu từ khi học bài'} />
            <Row label="Từ cần ôn hôm nay" to="/vocabulary" value={String(stats.dueWords)} />
            <Row label="Phỏng vấn đã luyện" to="/interview" value={`${stats.interviewCount} buổi`} note={stats.interviewAverage === null ? 'Chưa có điểm tự chấm' : `Tự chấm trung bình ${stats.interviewAverage}%`} />
          </dl>
        </Panel>
      </div>
    </div>
  )
}

function Row({ label, value, note, to }: { label: string; value: string; note?: string; to: string }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
      <dt>
        <Link to={to} className="font-medium underline-offset-4 hover:underline">
          {label}
        </Link>
        {note && <span className="block text-sm text-muted-foreground">{note}</span>}
      </dt>
      <dd className="text-xl font-bold tabular-nums">{value}</dd>
    </div>
  )
}

function NextLesson({ content }: { content: Parameters<typeof dayTitle>[0] }) {
  const { lessons } = useLearner()
  const id = nextLessonId(lessons)
  const position = id ? parseLessonId(id) : null
  if (!id || !position) {
    return (
      <section className="rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
        <h2 className="text-2xl font-bold">Bạn đã học xong 12 tuần</h2>
        <p className="mt-2 opacity-85">Giữ phản xạ bằng các buổi phỏng vấn thử và ôn sổ từ.</p>
        <Button asChild size="lg" variant="secondary" className="mt-6">
          <Link to="/interview">Phỏng vấn thử</Link>
        </Button>
      </section>
    )
  }
  const week = ROADMAP[position.week - 1]
  const info = dayTitle(content, week, position.day)
  const done = lessons[id]?.doneBlocks ?? []
  return (
    <section className="flex h-full flex-col rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
      <p className="text-sm text-sidebar-primary">
        Bài tiếp theo: Tuần {position.week}, ngày {position.day}
      </p>
      <h2 className="mt-1.5 text-xl font-bold text-balance sm:text-2xl">{info.title}</h2>
      <p className="mt-1 opacity-85">{info.titleVi}</p>
      <ul className="mt-5 mb-7 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {LESSON_BLOCKS.map((block) => (
          <li key={block.key} className={cn('flex items-center gap-1.5', done.includes(block.key) && 'text-sidebar-primary')}>
            {done.includes(block.key) && <Check className="size-4" aria-label="Đã xong" />}
            {block.titleVi} <span className="opacity-75">{block.minutes}'</span>
          </li>
        ))}
      </ul>
      <Button asChild size="lg" variant="secondary" className="mt-auto w-full px-3 font-bold max-[359px]:text-sm sm:w-fit sm:px-6">
        <Link to={`/lessons/${id}`}>
          {done.length ? 'CONTINUE TODAY’S LESSON' : 'START TODAY’S LESSON'} <ArrowRight aria-hidden />
        </Link>
      </Button>
    </section>
  )
}
