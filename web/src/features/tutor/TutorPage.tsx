import { useState } from 'react'
import { CopyButton } from '@/components/shared/CopyButton'
import { MicTextarea } from '@/components/shared/MicTextarea'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { Reveal } from '@/components/shared/Reveal'
import { ContentGate, Notice } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { GrammarView } from '@/features/lesson/GrammarView'
import { tutorPrompt } from '@/lib/aiPrompt'
import { useDraft, useLearner } from '@/lib/store'

const TASKS = [
  { id: 'correct', labelVi: 'Sửa câu của tôi', hint: 'Dán email hoặc câu bạn vừa viết', task: 'Correct my English sentences one by one and explain each mistake.' },
  { id: 'explain', labelVi: 'Giải thích ngữ pháp', hint: 'Ví dụ: khi nào dùng have done, khi nào dùng did?', task: 'Explain this grammar point with three HR examples, then give me three short exercises.' },
  { id: 'words', labelVi: 'Học từ HR', hint: 'Ví dụ: từ vựng về tuyển dụng', task: 'Teach me eight professional HR words about this topic, with Vietnamese meanings and example sentences.' },
  { id: 'chat', labelVi: 'Trò chuyện công sở', hint: 'Ví dụ: sếp hỏi vì sao tuyển chậm', task: 'Role-play this workplace conversation with me. You speak first. One turn at a time. Correct me after each turn.' },
  { id: 'questions', labelVi: 'Tạo câu phỏng vấn', hint: 'Dán mô tả công việc (JD) vào đây', task: 'Act as the interviewer for this job description. Ask me one question at a time, based on my background.' },
]

export default function TutorPage() {
  const { profile } = useLearner()
  const [selected, setSelected] = useState(TASKS[0])
  const [message, setMessage] = useDraft('tutor-message')
  return (
    <>
      <PageHeader title="English Tutor" subtitle="Soạn yêu cầu đúng trình độ và nghề của bạn, và tra ngữ pháp công sở." />
      <div className="space-y-5">
        <Notice title="App không tự trả lời">App soạn sẵn yêu cầu bằng tiếng Anh, bạn sao chép rồi dán vào ChatGPT hoặc Claude. Bản miễn phí là đủ, không cần mua gì.</Notice>
        <Panel title="Bạn muốn làm gì?">
          <div className="mb-4 flex flex-wrap gap-2" role="group" aria-label="Chọn việc">
            {TASKS.map((item) => (
              <Button key={item.id} size="sm" variant={item.id === selected.id ? 'default' : 'outline'} aria-pressed={item.id === selected.id} onClick={() => setSelected(item)}>
                {item.labelVi}
              </Button>
            ))}
          </div>
          <MicTextarea label="Nội dung gửi gia sư" value={message} onChange={setMessage} placeholder={selected.hint} />
          <CopyButton className="mt-4" variant="default" text={tutorPrompt(selected.task, message.trim(), profile)} label="Sao chép yêu cầu" done="Đã sao chép. Dán vào ChatGPT hoặc Claude." />
        </Panel>
        <section>
          <h2 className="mb-3 text-lg font-semibold">Sổ tay ngữ pháp công sở</h2>
          <ContentGate>
            {(content) => (
              <div className="space-y-3">
                {content.grammar.map((unit) => (
                  <Reveal key={unit.id} title={unit.titleVi}>
                    <GrammarView unit={unit} />
                  </Reveal>
                ))}
              </div>
            )}
          </ContentGate>
        </section>
      </div>
    </>
  )
}
