import { BookA, BookOpenCheck, Bot, ChartNoAxesColumn, FileUser, GraduationCap, LayoutDashboard, Map, MessagesSquare, MicVocal, Settings, type LucideIcon } from 'lucide-react'

export interface NavItem {
  to: string
  label: string
  labelVi: string
  icon: LucideIcon
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', labelVi: 'Hôm nay', icon: LayoutDashboard },
  { to: '/cv', label: 'My CV', labelVi: 'Hồ sơ của tôi', icon: FileUser },
  { to: '/roadmap', label: 'Learning Roadmap', labelVi: 'Lộ trình 12 tuần', icon: Map },
  { to: '/lessons', label: 'Daily Lessons', labelVi: 'Bài học hằng ngày', icon: BookOpenCheck },
  { to: '/interview', label: 'Interview Practice', labelVi: 'Luyện phỏng vấn', icon: MicVocal },
  { to: '/courses', label: 'HR English Courses', labelVi: 'Khóa học theo nghiệp vụ', icon: GraduationCap },
  { to: '/simulation', label: 'Workplace Simulation', labelVi: 'Đóng vai tình huống', icon: MessagesSquare },
  { to: '/vocabulary', label: 'Vocabulary Notebook', labelVi: 'Sổ từ vựng', icon: BookA },
  { to: '/tutor', label: 'English Tutor', labelVi: 'Gia sư và ngữ pháp', icon: Bot },
  { to: '/progress', label: 'Learning Progress', labelVi: 'Tiến độ học', icon: ChartNoAxesColumn },
  { to: '/settings', label: 'Settings', labelVi: 'Cài đặt', icon: Settings },
]

/** Shortcuts in the phone bottom bar. The rest is behind the menu button. */
export const MOBILE_ITEMS = [
  { ...NAV_ITEMS[0], short: 'Hôm nay' },
  { ...NAV_ITEMS[3], short: 'Bài học' },
  { ...NAV_ITEMS[4], short: 'Phỏng vấn' },
  { ...NAV_ITEMS[7], short: 'Sổ từ' },
]
