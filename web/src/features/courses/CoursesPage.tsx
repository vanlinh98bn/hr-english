import { FileText } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/shared/PageHeader'
import { ProgressBar } from '@/components/shared/ProgressBar'
import { Button } from '@/components/ui/button'
import { courseItemIds, COURSES } from '@/data/courses'
import { useLearner } from '@/lib/store'

export default function CoursesPage() {
  const { courseItems } = useLearner()
  return (
    <>
      <PageHeader
        title="HR English Courses"
        subtitle="Học theo đúng mảng việc bạn cần, không phụ thuộc lộ trình 12 tuần."
        action={<Button asChild variant="outline"><Link to="/templates"><FileText aria-hidden /> Mẫu văn bản HR</Link></Button>}
      />
      <ul className="grid gap-4 sm:grid-cols-2">
        {COURSES.map((course) => {
          const ids = courseItemIds(course)
          const done = ids.filter((id) => courseItems[id]).length
          return (
            <li key={course.id}>
              <Link to={`/courses/${course.id}`} className="flex h-full flex-col rounded-2xl border bg-card p-5 transition-colors outline-none hover:border-ring focus-visible:ring-3 focus-visible:ring-ring/50">
                <h2 className="text-lg font-semibold">{course.title}</h2>
                <p className="mt-1 mb-5 text-muted-foreground">{course.descriptionVi}</p>
                <p className="mt-auto mb-2 text-sm">
                  {course.lessonIds.length} bài học
                  {course.readingIds.length > 0 && `, ${course.readingIds.length} văn bản`}
                  {course.emailIds.length > 0 && `, ${course.emailIds.length} email`}
                  <span className="text-muted-foreground"> · Đã xong {done}/{ids.length}</span>
                </p>
                <ProgressBar value={done} max={ids.length} label={`Tiến độ ${course.titleVi}`} />
              </Link>
            </li>
          )
        })}
      </ul>
    </>
  )
}
