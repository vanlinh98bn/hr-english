import type { Bilingual, Dialogue, EmailTask, Exercise, GrammarUnit, InterviewQuestion, LearningContent, ReadingTask, SourceLesson, VocabularyItem } from '@/types/content'
import type { LessonBlockKey, LessonProgress } from '@/types/learning'

export interface RoadmapWeek {
  week: number
  title: string
  titleVi: string
  outcomeVi: string
  /** Three source lessons; each one covers two study days. */
  lessonIds: [string, string, string]
  grammarId: string
  readingId: string
  emailIds: [string, string]
  /** One interview question per study day. */
  questionIds: string[]
}

export const LESSON_BLOCKS: { key: LessonBlockKey; title: string; titleVi: string; minutes: number }[] = [
  { key: 'vocabulary', title: 'Vocabulary', titleVi: 'Từ vựng', minutes: 10 },
  { key: 'grammar', title: 'Grammar', titleVi: 'Ngữ pháp', minutes: 10 },
  { key: 'speaking', title: 'Listening & Speaking', titleVi: 'Nghe và nói', minutes: 15 },
  { key: 'practice', title: 'Practical Application', titleVi: 'Áp dụng thực tế', minutes: 15 },
  { key: 'review', title: 'Review & Assessment', titleVi: 'Ôn và kiểm tra', minutes: 10 },
]

const ids = (list: string) => list.split(' ')

export const ROADMAP: RoadmapWeek[] = [
  { week: 1, title: 'Self-introduction and HR background', titleVi: 'Giới thiệu bản thân và kinh nghiệm HR', outcomeVi: 'Tự giới thiệu 60 giây, không nhìn giấy.', lessonIds: ['b01', 'b02', 'c01'], grammarId: 'ng01', readingId: 'd06', emailIds: ['e21', 'e24'], questionIds: ids('q01 q34 q35 q04 q01 q05 q01') },
  { week: 2, title: 'HR responsibilities', titleVi: 'Công việc và trách nhiệm HR', outcomeVi: 'Kể được công việc hằng ngày, có con số cụ thể.', lessonIds: ['b03', 'b20', 'b06'], grammarId: 'ng03', readingId: 'd10', emailIds: ['e22', 'e25'], questionIds: ids('q19 q20 q50 q37 q12 q56 q04') },
  { week: 3, title: 'Recruitment', titleVi: 'Tuyển dụng', outcomeVi: 'Trao đổi nhu cầu tuyển với trưởng bộ phận.', lessonIds: ['b07', 'b08', 'b10'], grammarId: 'ng06', readingId: 'd05', emailIds: ['e03', 'e04'], questionIds: ids('q17 q21 q52 q43 q08 q48 q17') },
  { week: 4, title: 'Training and onboarding', titleVi: 'Đào tạo và hội nhập', outcomeVi: 'Hướng dẫn nhân viên mới trong ngày đầu tiên.', lessonIds: ['b11', 'b18', 'c03'], grammarId: 'ng07', readingId: 'd01', emailIds: ['e05', 'e09'], questionIds: ids('q51 q24 q40 q36 q32 q42 q51') },
  { week: 5, title: 'Compensation and payroll', titleVi: 'Lương và phúc lợi', outcomeVi: 'Giải thích phiếu lương và xử lý thắc mắc về lương.', lessonIds: ['b13', 'b12', 'b15'], grammarId: 'ng09', readingId: 'd03', emailIds: ['e11', 'e14'], questionIds: ids('q14 q16 q22 q45 q49 q53 q14') },
  { week: 6, title: 'Labor relations and administration', titleVi: 'Quan hệ lao động và hành chính', outcomeVi: 'Giải thích hợp đồng, kỷ luật và BHXH cho quản lý nước ngoài.', lessonIds: ['b16', 'b17', 'b14'], grammarId: 'ng08', readingId: 'd02', emailIds: ['e17', 'e19'], questionIds: ids('q18 q46 q15 q47 q44 q23 q55') },
  { week: 7, title: 'Interview preparation', titleVi: 'Chuẩn bị phỏng vấn', outcomeVi: 'Trả lời trôi chảy các câu mở đầu, lương và lý do nghỉ việc.', lessonIds: ['b22', 'b25', 'c04'], grammarId: 'ng04', readingId: 'd08', emailIds: ['e02', 'e06'], questionIds: ids('q01 q02 q33 q03 q25 q27 q07') },
  { week: 8, title: 'Experience-based interview', titleVi: 'Phỏng vấn theo kinh nghiệm', outcomeVi: 'Giải thích quy trình bạn đã làm và trả lời được câu hỏi đào sâu.', lessonIds: ['b24', 'b09', 'b21'], grammarId: 'ng10', readingId: 'd11', emailIds: ['e08', 'e10'], questionIds: ids('q08 q12 q17 q14 q50 q28 q06') },
  { week: 9, title: 'Behavioral interview', titleVi: 'Phỏng vấn hành vi (STAR)', outcomeVi: 'Có sẵn 4–6 câu chuyện thật theo STAR.', lessonIds: ['b23', 'b19', 'c05'], grammarId: 'ng12', readingId: 'd09', emailIds: ['e26', 'e28'], questionIds: ids('q38 q39 q09 q11 q41 q13 q10') },
  { week: 10, title: 'Workplace communication', titleVi: 'Giao tiếp công sở', outcomeVi: 'Báo cáo và nêu ý kiến trong cuộc họp.', lessonIds: ['c06', 'c07', 'c10'], grammarId: 'ng02', readingId: 'd07', emailIds: ['e23', 'e29'], questionIds: ids('q36 q56 q42 q40 q53 q54 q07') },
  { week: 11, title: 'Professional HR writing', titleVi: 'Viết email và văn bản HR', outcomeVi: 'Viết được một email rõ ràng trong 10 phút.', lessonIds: ['b05', 'c09', 'c08'], grammarId: 'ng11', readingId: 'd04', emailIds: ['e15', 'e27'], questionIds: ids('q33 q26 q57 q58 q59 q30 q29') },
  { week: 12, title: 'Final interview and workplace assessment', titleVi: 'Phỏng vấn thử và đánh giá cuối khóa', outcomeVi: 'Hoàn thành một buổi phỏng vấn thử trọn bộ.', lessonIds: ['b26', 'b04', 'c02'], grammarId: 'ng05', readingId: 'd12', emailIds: ['e30', 'e16'], questionIds: ids('q01 q25 q27 q31 q60 q24 q01') },
]

export const DAYS_PER_WEEK = 7
export const TOTAL_LESSONS = ROADMAP.length * DAYS_PER_WEEK

export const lessonId = (week: number, day: number) => `w${week}d${day}`

export function parseLessonId(id: string): { week: number; day: number } | null {
  const match = /^w(\d{1,2})d([1-7])$/.exec(id)
  if (!match) return null
  const week = Number(match[1])
  return week >= 1 && week <= ROADMAP.length ? { week, day: Number(match[2]) } : null
}

export const ALL_LESSON_IDS = ROADMAP.flatMap(({ week }) => Array.from({ length: DAYS_PER_WEEK }, (_, i) => lessonId(week, i + 1)))

export function nextLessonId(progress: Record<string, LessonProgress>): string | null {
  return ALL_LESSON_IDS.find((id) => !progress[id]?.completedAt) ?? null
}

const DAY_FOCUS = ['Viết ngắn', 'Đọc văn bản', 'Viết ngắn', 'Trả lời email', 'Viết ngắn', 'Trả lời email', 'Tổng ôn tuần']

export type PracticeTask =
  | { type: 'writing'; promptVi: string; sample: string | null }
  | { type: 'reading'; reading: ReadingTask }
  | { type: 'email'; email: EmailTask }

export interface DailyLesson {
  id: string
  week: RoadmapWeek
  day: number
  title: string
  titleVi: string
  focusVi: string
  source: SourceLesson
  vocabulary: VocabularyItem[]
  grammar: GrammarUnit
  grammarExercises: Exercise[]
  sentences: Bilingual[]
  dialogue: Dialogue
  practice: PracticeTask
  question: InterviewQuestion
}

/** Which source lesson a study day uses. Day 7 revisits the week. */
const sourceIdForDay = (week: RoadmapWeek, day: number) => week.lessonIds[Math.min(Math.floor((day - 1) / 2), 2)]

function must<T extends { id: string }>(items: T[], id: string): T {
  const item = items.find((candidate) => candidate.id === id)
  if (!item) throw new Error(`Missing learning content: ${id}`)
  return item
}

export function dayTitle(content: LearningContent, week: RoadmapWeek, day: number) {
  if (day === DAYS_PER_WEEK) return { title: 'Weekly review and mission', titleVi: 'Ôn tập và nhiệm vụ cuối tuần', focusVi: DAY_FOCUS[6] }
  const source = must(content.lessons, sourceIdForDay(week, day))
  return { title: source.title, titleVi: `${source.titleVi} (${day % 2 === 1 ? 'phần 1' : 'phần 2'})`, focusVi: DAY_FOCUS[day - 1] }
}

const WORDS_PER_DAY = 10
const SENTENCES_PER_DAY = 6

export function buildDailyLesson(content: LearningContent, weekNumber: number, day: number): DailyLesson {
  const week = ROADMAP[weekNumber - 1]
  const source = must(content.lessons, sourceIdForDay(week, day))
  const grammar = must(content.grammar, week.grammarId)
  const isReview = day === DAYS_PER_WEEK
  const part = (day - 1) % 2
  const sources = week.lessonIds.map((id) => must(content.lessons, id))

  let vocabulary: VocabularyItem[]
  let sentences: Bilingual[]
  if (isReview) {
    // Words that did not fit into days 1-6 come first, then a recap of the week.
    const leftovers = sources.flatMap((s) => s.vocabulary.slice(WORDS_PER_DAY * 2))
    const recap = sources.flatMap((s) => s.vocabulary.slice(0, 4))
    vocabulary = [...leftovers, ...recap].slice(0, WORDS_PER_DAY)
    sentences = sources.flatMap((s) => [s.sentences[0], s.sentences[s.sentences.length - 1]])
  } else {
    vocabulary = source.vocabulary.slice(part * WORDS_PER_DAY, (part + 1) * WORDS_PER_DAY)
    sentences = source.sentences.slice(part * SENTENCES_PER_DAY, (part + 1) * SENTENCES_PER_DAY)
  }

  const grammarExercises = Array.from({ length: 3 }, (_, i) => grammar.exercises[((day - 1) * 3 + i) % grammar.exercises.length])

  let practice: PracticeTask
  if (isReview) {
    practice = { type: 'writing', promptVi: `Nhiệm vụ tuần ${week.week}: ${week.outcomeVi} Nói hoặc viết 5–8 câu, dùng ít nhất 5 từ đã học trong tuần.`, sample: null }
  } else if (day === 2) {
    practice = { type: 'reading', reading: must(content.readings, week.readingId) }
  } else if (day === 4 || day === 6) {
    practice = { type: 'email', email: must(content.emails, week.emailIds[day === 4 ? 0 : 1]) }
  } else if (source.writing) {
    practice = { type: 'writing', ...source.writing }
  } else {
    practice = { type: 'writing', promptVi: `Mục tiêu bài: ${source.goalVi} Viết 4–5 câu về đúng công việc của bạn, dùng ít nhất 3 mẫu câu vừa học.`, sample: null }
  }

  return {
    id: lessonId(weekNumber, day),
    week,
    day,
    ...dayTitle(content, week, day),
    source,
    vocabulary,
    grammar,
    grammarExercises,
    sentences,
    dialogue: source.dialogues[isReview ? 2 : part],
    practice,
    question: must(content.questions, week.questionIds[day - 1]),
  }
}
