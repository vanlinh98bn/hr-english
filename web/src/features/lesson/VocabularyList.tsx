import { SaveWordButton } from '@/components/shared/SaveWordButton'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { Button } from '@/components/ui/button'
import { actions, hasWord, useLearner } from '@/lib/store'
import type { VocabularyItem } from '@/types/content'

export function VocabularyList({ words, source }: { words: VocabularyItem[]; source: string }) {
  const { vocabulary } = useLearner()
  const unsaved = words.filter((word) => !hasWord(vocabulary, word.en))
  return (
    <div>
      <ul className="divide-y">
        {words.map((word) => (
          <li key={word.en} className="flex items-start gap-1 py-3">
            <div className="min-w-0 flex-1 pt-1.5">
              <p>
                <span lang="en" className="font-semibold">{word.en}</span>
                <span className="ml-2 text-muted-foreground">{word.vi}</span>
              </p>
              {word.example && <p lang="en" className="mt-0.5 text-sm">{word.example}</p>}
            </div>
            <SpeakButton text={word.en} />
            <SaveWordButton word={{ ...word, source }} />
          </li>
        ))}
      </ul>
      {unsaved.length > 0 && (
        <Button type="button" variant="secondary" size="sm" className="mt-3" onClick={() => unsaved.forEach((word) => actions.saveWord({ ...word, source }))}>
          Lưu cả {unsaved.length} từ vào sổ
        </Button>
      )}
    </div>
  )
}
