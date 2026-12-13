import { History, Trash2 } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { Reveal } from '@/components/shared/Reveal'
import { ContentGate, EmptyState } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { INTERVIEW_PRESETS, QUESTION_GROUPS } from '@/data/interview'
import { sessionFromPreset, sessionFromQuestion } from '@/features/interview/session'
import { formatDateTime } from '@/lib/date'
import { sessionScore } from '@/lib/stats'
import { actions, useLearner } from '@/lib/store'
import type { LearningContent, QuestionGroup } from '@/types/content'
import type { InterviewSession } from '@/types/learning'

export default function InterviewPage() {
  return (
    <>
      <PageHeader title="Interview Practice" subtitle="Từng câu một, có câu hỏi đào sâu. Bạn tự chấm theo tiêu chí; app không giả làm AI chấm điểm." />
      <ContentGate>{(content) => <InterviewHome content={content} />}</ContentGate>
    </>
  )
}

function InterviewHome({ content }: { content: LearningContent }) {
  const navigate = useNavigate()
  const { sessions } = useLearner()
  const unfinished = sessions.find((session) => !session.finishedAt)

  const begin = (session: InterviewSession) => {
    actions.saveSession(session)
    navigate(`/interview/${session.id}`)
  }

  return (
    <Tabs defaultValue="start" className="gap-5">
      <TabsList className="max-w-full justify-start overflow-x-auto">
        <TabsTrigger value="start">Bắt đầu</TabsTrigger>
        <TabsTrigger value="bank">Ngân hàng câu hỏi</TabsTrigger>
        <TabsTrigger value="history">Lịch sử</TabsTrigger>
      </TabsList>

      <TabsContent value="start" className="space-y-5 text-base">
        {unfinished && (
          <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-secondary p-5">
            <div>
              <h2 className="font-semibold">Buổi đang dở: {unfinished.title}</h2>
              <p className="text-sm text-muted-foreground">Đã trả lời {unfinished.answers.length}/{unfinished.questionIds.length} câu</p>
            </div>
            <Button asChild><Link to={`/interview/${unfinished.id}`}>Làm tiếp</Link></Button>
          </section>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {INTERVIEW_PRESETS.map((preset) => (
            <section key={preset.id} className="flex flex-col rounded-2xl border bg-card p-5">
              <h2 className="text-lg font-semibold">{preset.title}</h2>
              <p className="mb-5 text-muted-foreground">{preset.titleVi}</p>
              <Button variant={preset.id === 'quick' ? 'default' : 'secondary'} className="mt-auto w-full sm:w-fit" onClick={() => begin(sessionFromPreset(preset, content.questions, sessions))}>
                Bắt đầu
              </Button>
            </section>
          ))}
        </div>
      </TabsContent>

      <TabsContent value="bank" className="space-y-3 text-base">
        {(Object.keys(QUESTION_GROUPS) as QuestionGroup[]).map((group) => {
          const questions = content.questions.filter((q) => q.group === group)
          return (
            <Reveal key={group} title={`${QUESTION_GROUPS[group].titleVi} (${questions.length} câu)`}>
              <ul className="-my-2 divide-y">
                {questions.map((question) => (
                  <li key={question.id} className="flex items-center justify-between gap-4 py-3">
                    <div>
                      <p lang="en" className="font-medium">{question.en}</p>
                      <p className="text-sm text-muted-foreground">{question.vi}</p>
                    </div>
                    <Button variant="secondary" size="sm" onClick={() => begin(sessionFromQuestion(question))}>Luyện</Button>
                  </li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </TabsContent>

      <TabsContent value="history" className="text-base">
        {sessions.length ? (
          <Panel>
            <ul className="-my-3 divide-y">
              {sessions.map((session) => {
                const score = sessionScore(session)
                return (
                  <li key={session.id} className="flex items-center gap-3 py-3">
                    <Link to={`/interview/${session.id}`} className="min-w-0 flex-1 underline-offset-4 hover:underline">
                      <span className="block font-medium">{session.title}</span>
                      <span className="block text-sm text-muted-foreground">
                        {formatDateTime(session.startedAt)} · {session.answers.length}/{session.questionIds.length} câu
                      </span>
                    </Link>
                    <span className="text-sm font-medium tabular-nums">{!session.finishedAt ? 'Đang dở' : `Tự chấm ${score ?? 0}%`}</span>
                    <Button variant="ghost" size="icon" aria-label={`Xóa buổi ${session.title}`} onClick={() => window.confirm('Xóa buổi phỏng vấn này khỏi lịch sử?') && actions.removeSession(session.id)}>
                      <Trash2 aria-hidden />
                    </Button>
                  </li>
                )
              })}
            </ul>
          </Panel>
        ) : (
          <EmptyState icon={History} title="Chưa có buổi phỏng vấn nào">Thử “Quick practice” với 3 câu, mất khoảng 10 phút.</EmptyState>
        )}
      </TabsContent>
    </Tabs>
  )
}
