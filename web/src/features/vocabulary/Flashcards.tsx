import { BookA } from 'lucide-react'
import { useState } from 'react'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { EmptyState } from '@/components/shared/States'
import { Button } from '@/components/ui/button'
import { toDayKey } from '@/lib/date'
import { shuffle } from '@/lib/random'
import { actions } from '@/lib/store'
import type { SavedWord } from '@/types/learning'

export function Flashcards({ words }: { words: SavedWord[] }) {
  // The queue is fixed when the tab opens; forgotten words go to the end.
  const [queue, setQueue] = useState(() => shuffle(words.filter((word) => word.dueOn <= toDayKey())).map((word) => word.id))
  const [hadDueWords] = useState(queue.length > 0)
  const [flipped, setFlipped] = useState(false)
  const pending = queue.filter((id) => words.some((word) => word.id === id))
  const word = words.find((item) => item.id === pending[0])

  if (!word) {
    const next = words.map((item) => item.dueOn).sort()[0]
    return (
      <EmptyState icon={BookA} title={hadDueWords ? 'Bạn đã ôn xong hôm nay' : 'Chưa có từ đến hạn ôn'}>
        {next > toDayKey() && <p>Lượt ôn tiếp theo: {new Date(`${next}T00:00:00`).toLocaleDateString('vi-VN')}.</p>}
        <Button variant="outline" onClick={() => setQueue(shuffle(words).slice(0, 20).map((item) => item.id))}>
          Ôn thêm {Math.min(20, words.length)} từ
        </Button>
      </EmptyState>
    )
  }

  const answer = (remembered: boolean) => {
    actions.reviewWord(word.id, remembered)
    const rest = pending.slice(1)
    setQueue(remembered ? rest : [...rest, word.id])
    setFlipped(false)
  }

  return (
    <div className="mx-auto max-w-xl">
      <p className="mb-3 text-sm text-muted-foreground">Còn {pending.length} từ</p>
      <section className="flex min-h-72 flex-col items-center justify-center gap-3 rounded-2xl border bg-card p-6 text-center">
        <div className="flex items-center gap-1">
          <p lang="en" className="text-2xl font-bold text-balance">{word.en}</p>
          <SpeakButton text={word.en} />
        </div>
        {flipped && (
          <div className="space-y-2">
            <p className="text-lg">{word.vi}</p>
            {word.definition && <p lang="en">{word.definition}</p>}
            {word.example && <p lang="en" className="text-muted-foreground">{word.example}</p>}
          </div>
        )}
      </section>
      <div className="mt-4 grid grid-cols-2 gap-3">
        {flipped ? (
          <>
            <Button size="lg" variant="outline" onClick={() => answer(false)}>
              Chưa nhớ
            </Button>
            <Button size="lg" onClick={() => answer(true)}>
              Đã nhớ
            </Button>
          </>
        ) : (
          <Button size="lg" className="col-span-2" onClick={() => setFlipped(true)}>
            Xem nghĩa
          </Button>
        )}
      </div>
    </div>
  )
}
