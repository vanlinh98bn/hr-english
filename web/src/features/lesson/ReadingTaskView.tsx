import { useState } from 'react'
import { ExerciseSet } from '@/components/shared/ExerciseSet'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { Button } from '@/components/ui/button'
import { VocabularyList } from '@/features/lesson/VocabularyList'
import { actions } from '@/lib/store'
import type { ReadingTask } from '@/types/content'

export function ReadingTaskView({ reading }: { reading: ReadingTask }) {
  const [showVi, setShowVi] = useState(false)
  return (
    <div className="space-y-8">
      <section>
        <h3 className="mb-1 font-semibold">1. Từ khóa trước khi đọc</h3>
        <VocabularyList words={reading.vocabulary.map((word) => ({ ...word, example: '' }))} source={reading.titleVi} />
      </section>
      <section>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-semibold">2. Đọc văn bản</h3>
          <Button type="button" variant="outline" size="sm" aria-pressed={showVi} onClick={() => setShowVi(!showVi)}>
            {showVi ? 'Ẩn bản dịch' : 'Hiện bản dịch'}
          </Button>
        </div>
        <article className="space-y-5 rounded-xl border bg-muted/40 p-4 sm:p-6">
          <header>
            <p className="text-sm text-muted-foreground">{reading.docType}</p>
            <p lang="en" className="text-lg font-semibold">{reading.title}</p>
          </header>
          {reading.blocks.map((block, index) =>
            block.type === 'text' ? (
              <div key={index} className="flex items-start gap-1">
                <div className="min-w-0 flex-1">
                  <p lang="en" className="whitespace-pre-line">{block.en}</p>
                  {showVi && <p className="mt-2 text-sm whitespace-pre-line text-muted-foreground">{block.vi}</p>}
                </div>
                <SpeakButton text={block.en} />
              </div>
            ) : (
              <div key={index} className="overflow-x-auto">
                <table className="w-full text-left">
                  <tbody className="divide-y">
                    {block.rows.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        <th scope="row" className="py-2 pr-4 font-normal">
                          <span lang="en">{row.en}</span>
                          {showVi && <span className="block text-sm text-muted-foreground">{row.vi}</span>}
                        </th>
                        <td className="py-2 text-right font-medium tabular-nums">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ),
          )}
        </article>
        <p className="mt-2 text-sm text-muted-foreground">Văn bản soạn để luyện đọc. Kiểm tra luật hiện hành trước khi dùng thật.</p>
      </section>
      <section>
        <h3 className="mb-3 font-semibold">3. Câu hỏi đọc hiểu</h3>
        <ExerciseSet storageKey={`reading-${reading.id}`} exercises={reading.questions.map((q) => ({ type: 'choice', ...q }))} onFinish={(score) => actions.addQuiz({ kind: 'reading', refId: reading.id, score })} />
      </section>
      <section>
        <h3 className="mb-2 font-semibold">Mẹo đọc</h3>
        <ul className="list-disc space-y-1 pl-5">
          {reading.tipsVi.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
