import { BookA } from 'lucide-react'
import { Panel } from '@/components/shared/Panel'
import { EmptyState } from '@/components/shared/States'
import { formatDateTime } from '@/lib/date'
import type { SavedWord } from '@/types/learning'

const LIMIT = 50

export function ReviewHistory({ words }: { words: SavedWord[] }) {
  const reviews = words
    .flatMap((word) => word.reviews.map((review) => ({ ...review, word })))
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, LIMIT)
  if (!reviews.length) {
    return (
      <EmptyState icon={BookA} title="Chưa có lượt ôn nào">
        Ôn vài thẻ, kết quả sẽ hiện ở đây.
      </EmptyState>
    )
  }
  return (
    <Panel title="Các lượt ôn" hint={`${LIMIT} lượt gần nhất`}>
      <ul className="divide-y">
        {reviews.map((review) => (
          <li key={`${review.word.id}-${review.at}`} className="flex items-center justify-between gap-4 py-2.5">
            <span>
              <b lang="en">{review.word.en}</b>
              <span className="block text-sm text-muted-foreground">{formatDateTime(review.at)}</span>
            </span>
            <span className="text-sm">{review.remembered ? 'Đã nhớ' : 'Chưa nhớ'}</span>
          </li>
        ))}
      </ul>
    </Panel>
  )
}
