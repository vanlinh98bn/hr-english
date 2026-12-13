export interface Scenario {
  id: string
  title: string
  titleVi: string
  roleVi: string
  /** [source lesson id, dialogue index] */
  scripts: [string, number][]
}

const all = (id: string): [string, number][] => [[id, 0], [id, 1], [id, 2]]

export const SCENARIOS: Scenario[] = [
  { id: 'interviewing', title: 'Interviewing job candidates', titleVi: 'Phỏng vấn ứng viên', roleVi: 'Bạn là người phỏng vấn', scripts: all('b09') },
  { id: 'requirements', title: 'Discussing recruitment requirements', titleVi: 'Trao đổi nhu cầu tuyển dụng', roleVi: 'Bạn nhận yêu cầu từ trưởng bộ phận', scripts: all('b07') },
  { id: 'policies', title: 'Explaining company policies', titleVi: 'Giải thích quy định công ty', roleVi: 'Bạn giải thích hợp đồng và chính sách', scripts: all('b16') },
  { id: 'payroll', title: 'Discussing overtime and payroll', titleVi: 'Trao đổi về tăng ca và lương', roleVi: 'Bạn trả lời thắc mắc về lương', scripts: [...all('b12'), ...all('b13')] },
  { id: 'complaints', title: 'Handling employee complaints', titleVi: 'Xử lý khiếu nại của nhân viên', roleVi: 'Bạn lắng nghe và xử lý', scripts: [...all('b19'), ...all('c05')] },
  { id: 'reports', title: 'Preparing recruitment reports', titleVi: 'Chuẩn bị báo cáo nhân sự', roleVi: 'Bạn trình bày số liệu', scripts: all('b21') },
  { id: 'onboarding', title: 'Conducting employee onboarding', titleVi: 'Đón và hướng dẫn nhân viên mới', roleVi: 'Bạn hướng dẫn ngày đầu', scripts: all('b11') },
  { id: 'managers', title: 'Communicating with department managers', titleVi: 'Làm việc với quản lý nước ngoài', roleVi: 'Bạn báo cáo và xin ý kiến', scripts: [...all('c10'), ...all('b26')] },
]

export const isLearner = (speaker: string) => speaker.startsWith('Linh') || speaker === 'HR'
