import type { Bilingual, QuestionGroup } from '@/types/content'

export const QUESTION_GROUPS: Record<QuestionGroup, { title: string; titleVi: string }> = {
  general: { title: 'Introduction & Motivation', titleVi: 'Giới thiệu và động lực' },
  experience: { title: 'Experience & Behavior', titleVi: 'Kinh nghiệm và hành vi' },
  technical: { title: 'HR Knowledge', titleVi: 'Chuyên môn HR' },
  situational: { title: 'Situations', titleVi: 'Xử lý tình huống' },
  closing: { title: 'Salary & Closing', titleVi: 'Lương và kết thúc' },
  'ask-back': { title: 'Your Questions', titleVi: 'Câu bạn hỏi lại' },
}

/** Suggested answer frames. Each step has an opening the learner can say immediately. */
export const ANSWER_STRUCTURES: Record<QuestionGroup, { name: string; steps: { label: string; starter: string }[] }> = {
  general: {
    name: 'Ý chính → Ví dụ → Liên hệ công việc',
    steps: [
      { label: 'Trả lời thẳng câu hỏi', starter: 'I think ... / I am ...' },
      { label: 'Một ví dụ thật từ CV', starter: 'For example, at my last company, I ...' },
      { label: 'Liên hệ với vị trí ứng tuyển', starter: 'That is why I believe I can ...' },
    ],
  },
  experience: {
    name: 'STAR',
    steps: [
      { label: 'Situation: bối cảnh', starter: 'When I worked at ..., we had a problem with ...' },
      { label: 'Task: việc của bạn', starter: 'My task was to ...' },
      { label: 'Action: bạn đã làm gì', starter: 'First, I ... Then I ...' },
      { label: 'Result: kết quả thật', starter: 'As a result, ...' },
    ],
  },
  technical: {
    name: 'Các bước thực hiện',
    steps: [
      { label: 'Bước đầu', starter: 'First, I ...' },
      { label: 'Bước tiếp theo', starter: 'Then I ... After that, I ...' },
      { label: 'Cách kiểm tra cho đúng', starter: 'Before I finish, I always check ...' },
      { label: 'Kinh nghiệm của bạn', starter: 'At ..., I did this for ... employees.' },
    ],
  },
  situational: {
    name: 'Lắng nghe → Kiểm tra → Hành động → Theo dõi',
    steps: [
      { label: 'Giữ bình tĩnh, lắng nghe', starter: 'First, I would listen and stay calm.' },
      { label: 'Kiểm tra dữ kiện và quy định', starter: 'Then I would check ...' },
      { label: 'Đưa ra giải pháp', starter: 'I would suggest ...' },
      { label: 'Theo dõi sau đó', starter: 'After that, I would follow up to ...' },
    ],
  },
  closing: {
    name: 'Ngắn, rõ, lịch sự',
    steps: [
      { label: 'Trả lời thẳng', starter: 'I am looking for ... / I can ...' },
      { label: 'Lý do ngắn', starter: 'This is based on ...' },
      { label: 'Thể hiện sự linh hoạt', starter: 'I am open to discussing it.' },
    ],
  },
  'ask-back': {
    name: 'Hỏi về công việc, không chỉ về quyền lợi',
    steps: [
      { label: 'Dẫn vào câu hỏi', starter: 'I would like to know more about ...' },
      { label: 'Câu hỏi chính', starter: 'What ...? / How ...?' },
      { label: 'Cảm ơn', starter: 'Thank you. That is very helpful.' },
    ],
  },
}

export const FOLLOW_UPS: Record<QuestionGroup, Bilingual[]> = {
  general: [
    { en: 'Can you give me a specific example?', vi: 'Bạn cho tôi một ví dụ cụ thể được không?' },
    { en: 'How is that useful for this position?', vi: 'Điều đó có ích gì cho vị trí này?' },
    { en: 'What would your last manager say about that?', vi: 'Quản lý cũ của bạn sẽ nói gì về điều đó?' },
  ],
  experience: [
    { en: 'What exactly was your role?', vi: 'Cụ thể vai trò của bạn là gì?' },
    { en: 'How did you measure the result?', vi: 'Bạn đo kết quả bằng cách nào?' },
    { en: 'What would you do differently next time?', vi: 'Lần sau bạn sẽ làm khác đi điều gì?' },
  ],
  technical: [
    { en: 'How many employees did you do this for?', vi: 'Bạn làm việc này cho bao nhiêu nhân viên?' },
    { en: 'How do you make sure there are no mistakes?', vi: 'Làm sao để bạn chắc chắn không có sai sót?' },
    { en: 'What was the most difficult part?', vi: 'Phần khó nhất là gì?' },
  ],
  situational: [
    { en: 'What if the manager does not agree with you?', vi: 'Nếu quản lý không đồng ý với bạn thì sao?' },
    { en: 'Has this ever happened to you?', vi: 'Bạn đã từng gặp tình huống này chưa?' },
    { en: 'Who would you inform first?', vi: 'Bạn sẽ báo cho ai đầu tiên?' },
  ],
  closing: [
    { en: 'Is that flexible?', vi: 'Điều đó có linh hoạt không?' },
    { en: 'Can you tell me more about your reasons?', vi: 'Bạn nói thêm về lý do được không?' },
  ],
  'ask-back': [{ en: 'Is there anything else you would like to know?', vi: 'Bạn còn muốn biết thêm gì không?' }],
}

export const SELF_CHECKS = [
  { id: 'direct', label: 'Câu đầu tiên trả lời thẳng câu hỏi' },
  { id: 'true', label: 'Mọi chi tiết đều đúng sự thật' },
  { id: 'example', label: 'Có ví dụ hoặc con số cụ thể' },
  { id: 'role', label: 'Nói rõ việc tôi đã làm (dùng "I")' },
  { id: 'fluent', label: 'Nói liền mạch, không nhìn bài mẫu' },
]

export interface InterviewPreset {
  id: string
  title: string
  titleVi: string
  plan: [QuestionGroup, number][]
  opensWithIntroduction: boolean
}

export const INTERVIEW_PRESETS: InterviewPreset[] = [
  { id: 'quick', title: 'Quick practice', titleVi: 'Luyện nhanh 3 câu', plan: [['general', 1], ['experience', 1], ['technical', 1]], opensWithIntroduction: false },
  { id: 'full', title: 'Full mock interview', titleVi: 'Phỏng vấn thử 9 câu', plan: [['general', 2], ['experience', 2], ['technical', 2], ['situational', 1], ['closing', 1]], opensWithIntroduction: true },
  { id: 'star', title: 'Behavioral (STAR)', titleVi: 'Kể chuyện kinh nghiệm, 4 câu', plan: [['experience', 4]], opensWithIntroduction: false },
  { id: 'technical', title: 'HR knowledge', titleVi: 'Chuyên môn và tình huống, 5 câu', plan: [['technical', 3], ['situational', 2]], opensWithIntroduction: false },
]
