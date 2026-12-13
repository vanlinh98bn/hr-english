import { Check, ChevronRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { ContentGate } from '@/components/shared/States'
import { courseItems, COURSES, type CourseItem } from '@/data/courses'
import { useLearner } from '@/lib/store'

const SECTIONS: { kind: CourseItem['kind']; title: string }[] = [
  { kind: 'lesson', title: 'Bài học' },
  { kind: 'reading', title: 'Đọc văn bản' },
  { kind: 'email', title: 'Trả lời email' },
]

export default function CoursePage() {
  const { courseId } = useParams()
  const progress = useLearner().courseItems
  const course = COURSES.find((item) => item.id === courseId)
  if (!course) return <Navigate to="/courses" replace />
  return (
    <>
      <PageHeader back={{ to: '/courses', label: 'Tất cả khóa học' }} title={course.title} subtitle={course.descriptionVi} />
      <ContentGate>
        {(content) => {
          const items = courseItems(course, content)
          return (
            <div className="space-y-5">
              {SECTIONS.map(({ kind, title }) => {
                const list = items.filter((item) => item.kind === kind)
                return list.length ? (
                  <Panel key={kind} title={title}>
                    <ul className="-mx-3 -mb-2">
                      {list.map((item) => (
                        <li key={item.id}>
                          <Link to={`/courses/${course.id}/${item.id}`} className="flex items-center gap-3 rounded-xl px-3 py-3 outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50">
                            <span className="min-w-0 flex-1">
                              <span lang="en" className="block font-medium">{item.title}</span>
                              <span className="block text-sm text-muted-foreground">{item.titleVi}</span>
                            </span>
                            {progress[item.id] ? <Check className="size-4 shrink-0 text-success" aria-label="Đã xong" /> : <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Panel>
                ) : null
              })}
            </div>
          )
        }}
      </ContentGate>
    </>
  )
}
