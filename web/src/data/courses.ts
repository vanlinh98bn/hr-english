import type { LearningContent } from '@/types/content'

export interface Course {
  id: string
  title: string
  titleVi: string
  descriptionVi: string
  lessonIds: string[]
  readingIds: string[]
  emailIds: string[]
}

const ids = (list: string) => list.split(' ')

export const COURSES: Course[] = [
  { id: 'recruitment', title: 'Recruitment English', titleVi: 'Tiếng Anh tuyển dụng', descriptionVi: 'Nhận nhu cầu tuyển, viết JD, sàng lọc, phỏng vấn ứng viên, mời nhận việc và từ chối.', lessonIds: ids('b07 b08 b09 b10'), readingIds: ids('d05 d06'), emailIds: ids('e01 e02 e03 e04 e06 e07 e08 e10') },
  { id: 'training', title: 'Training and Development', titleVi: 'Đào tạo và phát triển', descriptionVi: 'Hội nhập nhân viên mới, tổ chức khóa học, KPI và đánh giá cuối năm.', lessonIds: ids('b11 b18'), readingIds: ids('d12'), emailIds: ids('e05 e09 e27 e29') },
  { id: 'compensation', title: 'Compensation and Benefits', titleVi: 'Lương thưởng và phúc lợi', descriptionVi: 'Nghỉ phép, tăng ca, BHXH, thai sản, thưởng và bảo hiểm sức khỏe.', lessonIds: ids('b12 b14'), readingIds: ids('d04 d09'), emailIds: ids('e12 e13 e15 e17 e18') },
  { id: 'payroll', title: 'Payroll English', titleVi: 'Tiếng Anh tính lương', descriptionVi: 'Phiếu lương, thuế TNCN, con số và xử lý sai sót tiền lương.', lessonIds: ids('b13 b15 b06'), readingIds: ids('d03'), emailIds: ids('e11 e14 e20') },
  { id: 'labor-relations', title: 'Labor Relations', titleVi: 'Quan hệ lao động', descriptionVi: 'Hợp đồng, kỷ luật, nghỉ việc, khiếu nại và công đoàn.', lessonIds: ids('b16 b17 b19'), readingIds: ids('d02 d08 d10'), emailIds: ids('e19 e26 e28') },
  { id: 'administration', title: 'HR Administration', titleVi: 'Hành chính nhân sự', descriptionVi: 'Chức danh, tài sản, nhà cung cấp, giấy phép lao động và báo cáo nhân sự.', lessonIds: ids('b03 b20 b21'), readingIds: ids('d01 d07 d11'), emailIds: ids('e16 e21 e22 e23 e30') },
  { id: 'communication', title: 'Business Communication', titleVi: 'Giao tiếp công sở', descriptionVi: 'Trò chuyện, điện thoại, họp, email và làm việc với sếp nước ngoài.', lessonIds: ids('b04 b05 c01 c02 c03 c04 c05 c06 c07 c08 c09 c10 b26'), readingIds: [], emailIds: ids('e24 e25') },
  { id: 'interview', title: 'HR Interview English', titleVi: 'Tiếng Anh phỏng vấn HR', descriptionVi: 'Giới thiệu bản thân, kể kinh nghiệm, STAR, câu hỏi chuyên môn và lương.', lessonIds: ids('b01 b02 b22 b23 b24 b25'), readingIds: [], emailIds: [] },
]

export interface CourseItem {
  id: string
  kind: 'lesson' | 'reading' | 'email'
  title: string
  titleVi: string
}

export function courseItems(course: Course, content: LearningContent): CourseItem[] {
  const items: CourseItem[] = []
  for (const lesson of content.lessons) if (course.lessonIds.includes(lesson.id)) items.push({ id: lesson.id, kind: 'lesson', title: lesson.title, titleVi: lesson.titleVi })
  for (const reading of content.readings) if (course.readingIds.includes(reading.id)) items.push({ id: reading.id, kind: 'reading', title: reading.title, titleVi: reading.titleVi })
  for (const email of content.emails) if (course.emailIds.includes(email.id)) items.push({ id: email.id, kind: 'email', title: email.incoming.subject, titleVi: email.titleVi })
  return items
}

export const courseItemIds = (course: Course) => [...course.lessonIds, ...course.readingIds, ...course.emailIds]
