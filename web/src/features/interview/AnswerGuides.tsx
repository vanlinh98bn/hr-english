import { CopyButton } from '@/components/shared/CopyButton'
import { Reveal } from '@/components/shared/Reveal'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { ANSWER_STRUCTURES } from '@/data/interview'
import { interviewFeedbackPrompt } from '@/lib/aiPrompt'
import { useLearner } from '@/lib/store'
import type { InterviewQuestion, QuestionGroup } from '@/types/content'

export function StructureGuide({ group }: { group: QuestionGroup }) {
  const structure = ANSWER_STRUCTURES[group]
  return (
    <Reveal title={`Gợi ý cấu trúc: ${structure.name}`}>
      <ol className="space-y-3">
        {structure.steps.map((step) => (
          <li key={step.label}>
            <p className="text-sm text-muted-foreground">{step.label}</p>
            <p lang="en" className="font-medium">
              {step.starter}
            </p>
          </li>
        ))}
      </ol>
    </Reveal>
  )
}

/** First two sentences: a short version an elementary learner can start with. */
const shortVersion = (text: string) => (text.match(/[^.!?]+[.!?]+(?=\s|$)/g) ?? [text]).slice(0, 2).join('').trim()

export function SampleAnswer({ question }: { question: InterviewQuestion }) {
  const short = shortVersion(question.sample)
  return (
    <Reveal title="Câu trả lời tham khảo">
      {question.needsCheck && (
        <p className="mb-4 rounded-lg bg-warning-soft px-3 py-2.5 text-sm">
          <b className="text-warning">Đừng học thuộc nguyên văn.</b> Bài mẫu có thể chứa chi tiết không có trong CV của bạn. Thay bằng chuyện thật, nếu không sẽ lúng túng khi bị hỏi sâu.
        </p>
      )}
      <p className="text-sm font-semibold">Hai câu mở đầu, tập nói trước</p>
      <p lang="en" className="mt-1">{short}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <SpeakButton text={short} label="Nghe" />
        <SpeakButton text={short} label="Nghe chậm" slow />
      </div>
      <p className="mt-5 text-sm font-semibold">Bản đầy đủ</p>
      <p lang="en" className="mt-1">{question.sample}</p>
      <p className="mt-2 text-sm text-muted-foreground">{question.sampleVi}</p>
      <div className="mt-2">
        <SpeakButton text={question.sample} label="Nghe bản đầy đủ" />
      </div>
      <p className="mt-5 text-sm">
        <b>Ý nên có:</b> {question.keyPoints.join(' · ')}
      </p>
      <p className="mt-2 text-sm">
        <b>Mẹo:</b> {question.tipVi}
      </p>
    </Reveal>
  )
}

export function CopyFeedbackPrompt({ question, answer }: { question: InterviewQuestion; answer: string }) {
  const { profile } = useLearner()
  return (
    <div className="rounded-xl border bg-card p-4">
      <p className="font-medium">Muốn được sửa ngữ pháp?</p>
      <p className="mt-1 mb-3 text-sm text-muted-foreground">Sao chép câu trả lời kèm yêu cầu chấm rồi dán vào ChatGPT hoặc Claude, dùng bản miễn phí là được. Nội dung có kinh nghiệm trong hồ sơ của bạn, không có số điện thoại hay email.</p>
      <CopyButton text={interviewFeedbackPrompt(question, answer, profile)} label="Sao chép để nhờ AI chấm" done="Đã sao chép. Dán vào ChatGPT hoặc Claude." disabled={!answer.trim()} />
    </div>
  )
}
