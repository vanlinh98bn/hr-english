import { Bookmark, BookmarkCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { actions, hasWord, useLearner } from '@/lib/store'

export function SaveWordButton({ word }: { word: { en: string; vi: string; example: string; source: string } }) {
  const saved = hasWord(useLearner().vocabulary, word.en)
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      disabled={saved}
      aria-label={saved ? `Đã lưu ${word.en}` : `Lưu ${word.en} vào sổ từ`}
      onClick={() => actions.saveWord(word)}
    >
      {saved ? <BookmarkCheck className="text-success" aria-hidden /> : <Bookmark aria-hidden />}
    </Button>
  )
}
