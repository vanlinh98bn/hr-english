import { lazy } from 'react'
import { HashRouter, Route, Routes } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { ErrorBoundary } from '@/components/layout/ErrorBoundary'
import { Toaster } from '@/components/ui/sonner'
import { DashboardPage } from '@/features/dashboard/DashboardPage'

const CvPage = lazy(() => import('@/features/cv/CvPage'))
const RoadmapPage = lazy(() => import('@/features/roadmap/RoadmapPage'))
const LessonPage = lazy(() => import('@/features/lesson/LessonPage'))
const InterviewPage = lazy(() => import('@/features/interview/InterviewPage'))
const InterviewSessionPage = lazy(() => import('@/features/interview/InterviewSessionPage'))
const CoursesPage = lazy(() => import('@/features/courses/CoursesPage'))
const CoursePage = lazy(() => import('@/features/courses/CoursePage'))
const CourseItemPage = lazy(() => import('@/features/courses/CourseItemPage'))
const TemplatesPage = lazy(() => import('@/features/courses/TemplatesPage'))
const SimulationPage = lazy(() => import('@/features/simulation/SimulationPage'))
const ScenarioPage = lazy(() => import('@/features/simulation/ScenarioPage'))
const VocabularyPage = lazy(() => import('@/features/vocabulary/VocabularyPage'))
const TutorPage = lazy(() => import('@/features/tutor/TutorPage'))
const ProgressPage = lazy(() => import('@/features/progress/ProgressPage'))
const SettingsPage = lazy(() => import('@/features/settings/SettingsPage'))
const NotFoundPage = lazy(() => import('@/components/layout/NotFoundPage'))

// Single-user app: no sign-in, the site opens straight on the dashboard.
// Hash routes work on any static host without server rewrites.
export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="cv" element={<CvPage />} />
            <Route path="roadmap" element={<RoadmapPage />} />
            <Route path="lessons" element={<LessonPage />} />
            <Route path="lessons/:lessonId" element={<LessonPage />} />
            <Route path="interview" element={<InterviewPage />} />
            <Route path="interview/:sessionId" element={<InterviewSessionPage />} />
            <Route path="courses" element={<CoursesPage />} />
            <Route path="courses/:courseId" element={<CoursePage />} />
            <Route path="courses/:courseId/:itemId" element={<CourseItemPage />} />
            <Route path="templates" element={<TemplatesPage />} />
            <Route path="simulation" element={<SimulationPage />} />
            <Route path="simulation/:scenarioId" element={<ScenarioPage />} />
            <Route path="vocabulary" element={<VocabularyPage />} />
            <Route path="tutor" element={<TutorPage />} />
            <Route path="progress" element={<ProgressPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </HashRouter>
      <Toaster position="bottom-right" mobileOffset={{ bottom: 80 }} />
    </ErrorBoundary>
  )
}
