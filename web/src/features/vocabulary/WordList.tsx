import { Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Panel } from '@/components/shared/Panel'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { actions } from '@/lib/store'
import type { SavedWord } from '@/types/learning'

export function WordList({ words, onEdit }: { words: SavedWord[]; onEdit: (word: SavedWord) => void }) {
  const [query, setQuery] = useState('')
  const key = query.trim().toLowerCase()
  const shown = words.filter((word) => `${word.en} ${word.vi}`.toLowerCase().includes(key))
  return (
    <Panel>
      <Input type="search" aria-label="Tìm từ" placeholder="Tìm tiếng Anh hoặc tiếng Việt" value={query} onChange={(event) => setQuery(event.target.value)} />
      <ul className="mt-3 divide-y">
        {shown.map((word) => (
          <li key={word.id} className="flex items-start gap-1 py-3">
            <div className="min-w-0 flex-1 pt-1.5">
              <p>
                <span lang="en" className="font-semibold">{word.en}</span> <span className="ml-1 text-muted-foreground">{word.vi}</span>
              </p>
              {word.definition && <p lang="en" className="text-sm">{word.definition}</p>}
              {word.example && <p lang="en" className="text-sm text-muted-foreground">{word.example}</p>}
            </div>
            <SpeakButton text={word.en} />
            <Button variant="ghost" size="icon" aria-label={`Sửa ${word.en}`} onClick={() => onEdit(word)}>
              <Pencil aria-hidden />
            </Button>
            <Button variant="ghost" size="icon" aria-label={`Xóa ${word.en}`} onClick={() => window.confirm(`Xóa "${word.en}" khỏi sổ từ?`) && actions.removeWord(word.id)}>
              <Trash2 aria-hidden />
            </Button>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="py-6 text-center text-muted-foreground">Không có từ nào khớp “{query}”.</p>}
    </Panel>
  )
}
