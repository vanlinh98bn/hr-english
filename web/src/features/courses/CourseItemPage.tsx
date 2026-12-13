import { Check } from 'lucide-react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { DialogueView } from '@/components/shared/DialogueView'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { SentencePractice } from '@/components/shared/SentencePractice'
import { ContentGate } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { courseItems, COURSES } from '@/data/courses'
import { EmailTaskView } from '@/features/lesson/EmailTaskView'
import { ReadingTaskView } from '@/features/lesson/ReadingTaskView'
import { VocabularyList } from '@/features/lesson/VocabularyList'
import { WritingTask } from '@/features/lesson/WritingTask'
import { actions, useLearner } from '@/lib/store'
import type { LearningContent, SourceLesson } from '@/types/content'

export default function CourseItemPage() {
  const { courseId, itemId } = useParams()
  const navigate = useNavigate()
  const progress = useLearner().courseItems
  const course = COURSES.find((item) => item.id === courseId)
  if (!course) return <Navigate to="/courses" replace />
  return (
    <ContentGate>
      {(content) => {
        const items = courseItems(course, content)
        const index = items.findIndex((item) => item.id === itemId)
        const item = items[index]
        if (!item) return <Navigate to={`/courses/${course.id}`} replace />
        const next = items[index + 1]
        return (
          <div key={item.id}>
            <PageHeader back={{ to: `/courses/${course.id}`, label: course.title }} title={item.title} subtitle={item.titleVi} />
            <ItemBody content={content} id={item.id} />
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  actions.completeCourseItem(item.id)
                  navigate(next ? `/courses/${course.id}/${next.id}` : `/courses/${course.id}`)
                }}
              >
                <Check aria-hidden /> {progress[item.id] ? (next ? 'Bài tiếp theo' : 'Về khóa học') : 'Đánh dấu đã học'}
              </Button>
            </div>
          </div>
        )
      }}
    </ContentGate>
  )
}

function ItemBody({ content, id }: { content: LearningContent; id: string }) {
  const reading = content.readings.find((item) => item.id === id)
  if (reading) return <Panel><ReadingTaskView reading={reading} /></Panel>
  const email = content.emails.find((item) => item.id === id)
  if (email) return <Panel><EmailTaskView email={email} /></Panel>
  const lesson = content.lessons.find((item) => item.id === id)
  return lesson ? <LessonBody lesson={lesson} /> : null
}

function LessonBody({ lesson }: { lesson: SourceLesson }) {
  return (
    <Tabs defaultValue="words" className="gap-5">
      <TabsList className="max-w-full justify-start overflow-x-auto">
        <TabsTrigger value="words">Từ vựng</TabsTrigger>
        <TabsTrigger value="sentences">Mẫu câu</TabsTrigger>
        <TabsTrigger value="dialogues">Hội thoại</TabsTrigger>
        <TabsTrigger value="apply">Áp dụng</TabsTrigger>
      </TabsList>
      <TabsContent value="words" className="text-base"><Panel><VocabularyList words={lesson.vocabulary} source={lesson.titleVi} /></Panel></TabsContent>
      <TabsContent value="sentences" className="text-base"><Panel><ul className="divide-y">{lesson.sentences.map((s) => <SentencePractice key={s.en} sentence={s} />)}</ul></Panel></TabsContent>
      <TabsContent value="dialogues" className="space-y-5 text-base">{lesson.dialogues.map((d, i) => <Panel key={i} title={`Hội thoại ${i + 1}`}><DialogueView dialogue={d} /></Panel>)}</TabsContent>
      <TabsContent value="apply" className="space-y-5 text-base">
        {lesson.notesVi.length > 0 && <Panel title="Ghi nhớ"><ul className="list-disc space-y-2 pl-5">{lesson.notesVi.map((n) => <li key={n}>{n}</li>)}</ul></Panel>}
        <Panel title="Viết ngắn">
          <WritingTask storageKey={`course-${lesson.id}`} promptVi={lesson.writing?.promptVi ?? `Mục tiêu bài: ${lesson.goalVi} Viết 4–5 câu về đúng công việc của bạn.`} sample={lesson.writing?.sample ?? null} />
        </Panel>
      </TabsContent>
    </Tabs>
  )
}
