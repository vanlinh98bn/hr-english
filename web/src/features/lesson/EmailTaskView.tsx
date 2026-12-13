import { useState } from 'react'
import { ExerciseSet } from '@/components/shared/ExerciseSet'
import { MicTextarea } from '@/components/shared/MicTextarea'
import { Reveal } from '@/components/shared/Reveal'
import { SentencePractice } from '@/components/shared/SentencePractice'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { actions, useDraft } from '@/lib/store'
import type { EmailTask } from '@/types/content'

export function EmailTaskView({ email }: { email: EmailTask }) {
  const [showVi, setShowVi] = useState(false)
  const [reply, setReply] = useDraft(`email:${email.id}`)
  const [checks, setChecks] = useDraft(`email-checks:${email.id}`)
  const ticked = checks ? checks.split(',') : []
  const toggle = (id: string, on: boolean) => setChecks((on ? [...ticked, id] : ticked.filter((x) => x !== id)).join(','))
  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-3 font-semibold">1. Đọc email</h3>
        <div className="rounded-xl border bg-muted/40 p-4">
          <p className="text-sm text-muted-foreground">Từ: {email.incoming.from}</p>
          <p className="mb-3 font-semibold">{email.incoming.subject}</p>
          <p lang={showVi ? 'vi' : 'en'} className="whitespace-pre-line">{showVi ? email.incoming.bodyVi : email.incoming.body}</p>
        </div>
        <div className="mt-3 flex gap-2">
          <SpeakButton text={email.incoming.body} label="Nghe" />
          <Button type="button" variant="outline" size="sm" aria-pressed={showVi} onClick={() => setShowVi(!showVi)}>
            {showVi ? 'Xem tiếng Anh' : 'Xem bản dịch'}
          </Button>
        </div>
      </section>
      <section>
        <h3 className="mb-3 font-semibold">2. Kiểm tra hiểu bài</h3>
        <ExerciseSet storageKey={`email-${email.id}`} exercises={email.questions.map((q) => ({ type: 'choice', ...q }))} onFinish={(score) => actions.addQuiz({ kind: 'email', refId: email.id, score })} />
      </section>
      <section>
        <h3 className="mb-1 font-semibold">3. Cụm từ để trả lời</h3>
        <ul className="divide-y">
          {email.phrases.map((phrase) => (
            <SentencePractice key={phrase.en} sentence={phrase} />
          ))}
        </ul>
      </section>
      <section className="space-y-4">
        <h3 className="font-semibold">4. Viết trả lời</h3>
        <p>{email.taskVi}</p>
        <MicTextarea label="Email trả lời của bạn" value={reply} onChange={setReply} rows={9} />
        <fieldset>
          <legend className="mb-1 text-sm font-medium">Tự kiểm tra, email của bạn đã có:</legend>
          {email.checklist.map((label, index) => (
            <label key={label} className="flex min-h-10 cursor-pointer items-center gap-3">
              <Checkbox checked={ticked.includes(String(index))} onCheckedChange={(on) => toggle(String(index), on === true)} />
              {label}
            </label>
          ))}
        </fieldset>
        <Reveal title="Xem thư mẫu và lưu ý">
          <p lang="en" className="whitespace-pre-line">{email.sample}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5 text-sm">
            {email.tipsVi.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </Reveal>
      </section>
    </div>
  )
}
