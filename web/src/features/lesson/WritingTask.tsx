import { MicTextarea } from '@/components/shared/MicTextarea'
import { Reveal } from '@/components/shared/Reveal'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { useDraft } from '@/lib/store'

export function WritingTask({ storageKey, promptVi, sample }: { storageKey: string; promptVi: string; sample: string | null }) {
  const [text, setText] = useDraft(`writing:${storageKey}`)
  return (
    <div className="space-y-4">
      <p>{promptVi}</p>
      <MicTextarea label="Bài viết của bạn" value={text} onChange={setText} rows={7} />
      {sample && (
        <Reveal title="Xem bài mẫu">
          <p lang="en" className="whitespace-pre-line">{sample}</p>
          <SpeakButton text={sample} label="Nghe" className="mt-3" />
        </Reveal>
      )}
    </div>
  )
}
