import { useMemo } from 'react'
import { DialogueView } from '@/components/shared/DialogueView'
import { ExerciseSet } from '@/components/shared/ExerciseSet'
import { MicTextarea } from '@/components/shared/MicTextarea'
import { Panel } from '@/components/shared/Panel'
import { SentencePractice } from '@/components/shared/SentencePractice'
import { SpeakButton } from '@/components/shared/SpeakButton'
import type { DailyLesson } from '@/data/roadmap'
import { CopyFeedbackPrompt, SampleAnswer, StructureGuide } from '@/features/interview/AnswerGuides'
import { EmailTaskView } from '@/features/lesson/EmailTaskView'
import { GrammarView } from '@/features/lesson/GrammarView'
import { buildReviewQuiz } from '@/features/lesson/quiz'
import { ReadingTaskView } from '@/features/lesson/ReadingTaskView'
import { VocabularyList } from '@/features/lesson/VocabularyList'
import { WritingTask } from '@/features/lesson/WritingTask'
import { actions, useDraft } from '@/lib/store'
import type { LessonBlockKey } from '@/types/learning'

interface Props {
  lesson: DailyLesson
  block: LessonBlockKey
  onFinishQuiz: (score: number) => void
}

export function LessonBlock({ lesson, block, onFinishQuiz }: Props) {
  switch (block) {
    case 'vocabulary':
      return (
        <Panel title="Từ vựng hôm nay" hint="Nghe, đọc to hai lần, rồi lưu những từ bạn chưa nhớ.">
          <VocabularyList words={lesson.vocabulary} source={lesson.source.titleVi} />
        </Panel>
      )
    case 'grammar':
      return (
        <div className="space-y-5">
          <Panel title={lesson.grammar.title} hint={lesson.grammar.titleVi}>
            <GrammarView unit={lesson.grammar} />
          </Panel>
          <Panel title="Bài tập ngữ pháp">
            <ExerciseSet storageKey={`${lesson.id}-grammar`} exercises={lesson.grammarExercises} />
          </Panel>
        </div>
      )
    case 'speaking':
      return (
        <div className="space-y-5">
          <Panel title="Nghe và nói theo" hint="Nghe mẫu, bấm micro rồi nói lại. Từ máy chưa nghe ra sẽ được gạch chân.">
            <ul className="divide-y">
              {lesson.sentences.map((sentence) => (
                <SentencePractice key={sentence.en} sentence={sentence} />
              ))}
            </ul>
          </Panel>
          <Panel title="Hội thoại">
            <DialogueView dialogue={lesson.dialogue} />
          </Panel>
        </div>
      )
    case 'practice':
      return (
        <div className="space-y-5">
          <DailyQuestion lesson={lesson} />
          <PracticePanel lesson={lesson} />
        </div>
      )
    case 'review':
      return <ReviewBlock lesson={lesson} onFinishQuiz={onFinishQuiz} />
  }
}

function PracticePanel({ lesson }: { lesson: DailyLesson }) {
  const { practice } = lesson
  switch (practice.type) {
    case 'writing':
      return (
        <Panel title="Viết ngắn">
          <WritingTask storageKey={lesson.id} promptVi={practice.promptVi} sample={practice.sample} />
        </Panel>
      )
    case 'email':
      return (
        <Panel title="Trả lời email" hint={practice.email.titleVi}>
          <EmailTaskView email={practice.email} />
        </Panel>
      )
    case 'reading':
      return (
        <Panel title="Đọc văn bản" hint={practice.reading.titleVi}>
          <ReadingTaskView reading={practice.reading} />
        </Panel>
      )
  }
}

function DailyQuestion({ lesson }: { lesson: DailyLesson }) {
  const { question } = lesson
  const [answer, setAnswer] = useDraft(`daily-question:${lesson.id}`)
  return (
    <Panel title="Câu phỏng vấn hôm nay" hint="Nói 3–5 câu ngắn là đủ.">
      <div className="mb-4 flex items-start gap-1">
        <div className="flex-1 pt-1">
          <p lang="en" className="text-lg font-semibold text-balance">{question.en}</p>
          <p className="text-muted-foreground">{question.vi}</p>
        </div>
        <SpeakButton text={question.en} />
      </div>
      <div className="space-y-4">
        <StructureGuide group={question.group} />
        <MicTextarea label="Câu trả lời của bạn" value={answer} onChange={setAnswer} />
        <SampleAnswer question={question} />
        {answer.trim() && <CopyFeedbackPrompt question={question} answer={answer} />}
      </div>
    </Panel>
  )
}

function ReviewBlock({ lesson, onFinishQuiz }: Omit<Props, 'block'>) {
  const quiz = useMemo(() => buildReviewQuiz(lesson), [lesson])
  return (
    <div className="space-y-5">
      {lesson.source.notesVi.length > 0 && (
        <Panel title="Ghi nhớ">
          <ul className="list-disc space-y-2 pl-5">
            {lesson.source.notesVi.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </Panel>
      )}
      <Panel title="Kiểm tra nhanh" hint="Trả lời hết các câu rồi bấm Hoàn thành bài.">
        <ExerciseSet
          storageKey={`${lesson.id}-review`}
          exercises={quiz}
          finishLabel="Hoàn thành bài"
          onFinish={(score) => {
            actions.addQuiz({ kind: 'lesson', refId: lesson.id, score })
            onFinishQuiz(score)
          }}
        />
      </Panel>
    </div>
  )
}
