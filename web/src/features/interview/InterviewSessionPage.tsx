import { ArrowRight, Eye, EyeOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { MicTextarea } from '@/components/shared/MicTextarea'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { Reveal } from '@/components/shared/Reveal'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { ContentGate } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { FOLLOW_UPS, QUESTION_GROUPS, SELF_CHECKS } from '@/data/interview'
import { CopyFeedbackPrompt, SampleAnswer, StructureGuide } from '@/features/interview/AnswerGuides'
import { formatSeconds } from '@/lib/date'
import { speak, toWords } from '@/lib/speech'
import { sessionScore } from '@/lib/stats'
import { actions, useDraft, useLearner } from '@/lib/store'
import type { InterviewQuestion } from '@/types/content'
import type { InterviewAnswer, InterviewSession } from '@/types/learning'

export default function InterviewSessionPage() {
  const { sessionId } = useParams()
  const session = useLearner().sessions.find((item) => item.id === sessionId)
  if (!session) return <Navigate to="/interview" replace />
  return (
    <ContentGate>
      {(content) => {
        const questions = session.questionIds.flatMap((id) => content.questions.find((q) => q.id === id) ?? [])
        return session.finishedAt ? <Summary session={session} questions={questions} /> : <Runner key={session.id} session={session} questions={questions} />
      }}
    </ContentGate>
  )
}

function Runner({ session, questions }: { session: InterviewSession; questions: InterviewQuestion[] }) {
  const [index, setIndex] = useState(() => Math.min(session.answers.length, questions.length - 1))
  const question = questions[index]
  const answer = session.answers[index]
  const isLast = index === questions.length - 1

  const saveAnswer = (next: InterviewAnswer) => {
    const answers = [...session.answers]
    answers[index] = next
    actions.saveSession({ ...session, answers })
  }
  const next = () => {
    if (isLast) actions.saveSession({ ...session, finishedAt: new Date().toISOString() })
    else setIndex(index + 1)
    window.scrollTo(0, 0)
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader back={{ to: '/interview', label: 'Thoát, đã tự lưu' }} title={`Câu ${index + 1}/${questions.length}`} subtitle={QUESTION_GROUPS[question.group].titleVi} />
      <ProgressBar value={index + (answer ? 1 : 0)} max={questions.length} label="Tiến độ buổi phỏng vấn" className="mb-5" />
      {answer ? (
        <Feedback question={question} answer={answer} onChange={saveAnswer} onNext={next} isLast={isLast} />
      ) : (
        <AskQuestion key={question.id} question={question} draftKey={`interview:${session.id}:${question.id}`} onSubmit={saveAnswer} />
      )}
    </div>
  )
}

function AskQuestion({ question, draftKey, onSubmit }: { question: InterviewQuestion; draftKey: string; onSubmit: (answer: InterviewAnswer) => void }) {
  const { speechRate, accent } = useLearner().settings
  const [text, setText] = useDraft(draftKey)
  const [hidden, setHidden] = useState(false)
  const [showVi, setShowVi] = useState(false)
  const [listening, setListening] = useState(false)
  const [seconds, setSeconds] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => speak(question.en, { rate: speechRate, accent }), 300)
    return () => window.clearTimeout(timer)
    // Read the question aloud once when it appears, not again when settings change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [question.id])

  useEffect(() => {
    if (!listening) return
    const timer = window.setInterval(() => setSeconds((n) => n + 1), 1000)
    return () => window.clearInterval(timer)
  }, [listening])

  const submit = () => {
    onSubmit({ questionId: question.id, text: text.trim(), seconds, selfChecks: [] })
    setText('')
  }

  return (
    <div className="space-y-4">
      <section className="rounded-2xl bg-primary p-6 text-primary-foreground">
        <p lang="en" className="text-xl font-semibold text-balance sm:text-2xl">{hidden ? 'Nghe câu hỏi rồi trả lời' : question.en}</p>
        {showVi && <p className="mt-2 opacity-85">{question.vi}</p>}
        <div className="mt-5 flex flex-wrap gap-2 text-foreground">
          <SpeakButton text={question.en} label="Nghe lại" />
          <Button variant="outline" size="sm" onClick={() => setHidden(!hidden)}>
            {hidden ? <Eye aria-hidden /> : <EyeOff aria-hidden />} {hidden ? 'Hiện chữ' : 'Giấu chữ, chỉ nghe'}
          </Button>
          <Button variant="outline" size="sm" aria-pressed={showVi} onClick={() => setShowVi(!showVi)}>{showVi ? 'Ẩn tiếng Việt' : 'Dịch tiếng Việt'}</Button>
        </div>
      </section>
      <StructureGuide group={question.group} />
      <Panel>
        <MicTextarea label="Câu trả lời của bạn" value={text} onChange={setText} rows={7} onListeningChange={setListening} />
        {seconds > 0 && <p className="mt-2 text-sm text-muted-foreground tabular-nums">Đã nói {formatSeconds(seconds)}{seconds > 120 ? '. Nên kết thúc trong 2 phút.' : ''}</p>}
      </Panel>
      <Button size="lg" className="w-full sm:w-auto" disabled={!text.trim() || listening} onClick={submit}>
        Trả lời xong <ArrowRight aria-hidden />
      </Button>
    </div>
  )
}

function observations(question: InterviewQuestion, answer: InterviewAnswer): string[] {
  const words = toWords(answer.text)
  const notes: string[] = []
  const short = question.group === 'closing' || question.group === 'ask-back'
  if (!short && words.length < 30) notes.push(`${words.length} từ: hơi ngắn. Thêm một ví dụ thật, 30–80 từ là vừa với trình độ hiện tại.`)
  else if (words.length > 180) notes.push(`${words.length} từ: khá dài. Thử gói lại trong 2 phút.`)
  else notes.push(`${words.length} từ: độ dài ổn.`)
  if (answer.seconds >= 10) {
    const pace = Math.round((words.length * 60) / answer.seconds)
    notes.push(`Tốc độ khoảng ${pace} từ/phút${pace < 70 ? ', có nhiều quãng dừng. Tập lại 2 lần cho liền mạch.' : pace > 170 ? ', hơi nhanh.' : ', dễ nghe.'}`)
  }
  if (question.group === 'experience' && words.includes('we') && !words.includes('i')) notes.push('Bạn chỉ dùng "we". Nói rõ phần việc của bạn bằng "I".')
  if (question.group === 'experience' && !/\d/.test(answer.text)) notes.push('Chưa có con số nào. Nếu có số liệu thật, hãy thêm vào.')
  return notes
}

function Feedback({ question, answer, onChange, onNext, isLast }: { question: InterviewQuestion; answer: InterviewAnswer; onChange: (answer: InterviewAnswer) => void; onNext: () => void; isLast: boolean }) {
  // Stable per question, so a re-render never swaps the follow-up.
  const options = FOLLOW_UPS[question.group]
  const followUp = options[Number(question.id.slice(1)) % options.length]
  const [followText, setFollowText] = useDraft(`follow-up:${question.id}`)
  return (
    <div className="space-y-4">
      <Panel title="Bạn vừa trả lời" hint={question.en}>
        <p lang="en" className="whitespace-pre-line">{answer.text}</p>
        <ul className="mt-4 list-disc space-y-1 border-t pt-4 pl-5 text-sm">{observations(question, answer).map((note) => <li key={note}>{note}</li>)}</ul>
      </Panel>
      <Panel title="Câu hỏi đào sâu" hint="Nhà tuyển dụng thường hỏi tiếp. Trả lời to thành tiếng, 1–2 câu.">
        <div className="mb-3 flex items-start gap-1">
          <p className="flex-1 pt-2"><b lang="en">{followUp.en}</b> <span className="block text-sm text-muted-foreground">{followUp.vi}</span></p>
          <SpeakButton text={followUp.en} />
        </div>
        <MicTextarea label="Trả lời câu hỏi đào sâu" value={followText} onChange={setFollowText} rows={3} />
      </Panel>
      <Panel title="Tự chấm" hint="Chấm thật lòng, vì điểm này chỉ để bạn theo dõi mình.">
        {SELF_CHECKS.map((check) => (
          <label key={check.id} className="flex min-h-11 cursor-pointer items-center gap-3">
            <Checkbox checked={answer.selfChecks.includes(check.id)} onCheckedChange={(on) => onChange({ ...answer, selfChecks: on ? [...answer.selfChecks, check.id] : answer.selfChecks.filter((id) => id !== check.id) })} />
            {check.label}
          </label>
        ))}
      </Panel>
      <SampleAnswer question={question} />
      <CopyFeedbackPrompt question={question} answer={answer.text} />
      <Button size="lg" className="w-full sm:w-auto" onClick={onNext}>{isLast ? 'Xem kết quả' : 'Câu tiếp theo'} <ArrowRight aria-hidden /></Button>
    </div>
  )
}

function Summary({ session, questions }: { session: InterviewSession; questions: InterviewQuestion[] }) {
  const missing = SELF_CHECKS.map((check) => ({ ...check, count: session.answers.filter((a) => !a.selfChecks.includes(check.id)).length })).sort((a, b) => b.count - a.count)[0]
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <PageHeader back={{ to: '/interview', label: 'Luyện phỏng vấn' }} title="Kết quả buổi luyện" subtitle={session.title} />
      <Panel>
        <p className="text-4xl font-bold tabular-nums">{sessionScore(session) ?? 0}%</p>
        <p className="text-muted-foreground">tiêu chí tự chấm đã đạt, trên {session.answers.length} câu</p>
        {missing.count > 0 && <p className="mt-4 border-t pt-4"><b>Lần sau tập trung vào:</b> {missing.label.toLowerCase()} (còn thiếu ở {missing.count} câu).</p>}
      </Panel>
      {questions.map((question, index) => {
        const answer = session.answers[index]
        return answer ? (
          <Reveal key={question.id} title={`${index + 1}. ${question.en}`}>
            <p lang="en" className="mb-4 whitespace-pre-line">{answer.text}</p>
            <div className="space-y-3">
              <SampleAnswer question={question} />
              <CopyFeedbackPrompt question={question} answer={answer.text} />
            </div>
          </Reveal>
        ) : null
      })}
      <Button asChild><Link to="/interview">Luyện buổi khác</Link></Button>
    </div>
  )
}
