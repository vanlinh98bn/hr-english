import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { actions, hasWord, useLearner } from '@/lib/store'
import type { SavedWord } from '@/types/learning'

const FIELDS = [
  { key: 'en', label: 'Từ tiếng Anh', required: true },
  { key: 'vi', label: 'Nghĩa tiếng Việt', required: true },
  { key: 'definition', label: 'Định nghĩa tiếng Anh (nếu có)', required: false },
  { key: 'example', label: 'Câu ví dụ (nếu có)', required: false },
] as const

export function WordDialog({ word, onClose }: { word: SavedWord | null; onClose: () => void }) {
  const { vocabulary } = useLearner()
  const [form, setForm] = useState({ en: word?.en ?? '', vi: word?.vi ?? '', definition: word?.definition ?? '', example: word?.example ?? '' })
  const [error, setError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const entry = { en: form.en.trim(), vi: form.vi.trim(), definition: form.definition.trim(), example: form.example.trim() }
    if (!entry.en || !entry.vi) return setError('Cần nhập cả từ tiếng Anh và nghĩa tiếng Việt.')
    if (hasWord(vocabulary.filter((item) => item.id !== word?.id), entry.en)) return setError(`"${entry.en}" đã có trong sổ.`)
    if (word) actions.editWord(word.id, entry)
    else actions.saveWord({ ...entry, source: 'Tự thêm' })
    onClose()
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{word ? 'Sửa từ' : 'Thêm từ mới'}</DialogTitle>
          <DialogDescription>Câu ví dụ lấy từ công việc của bạn sẽ dễ nhớ nhất.</DialogDescription>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          {FIELDS.map((field) => (
            <div key={field.key} className="space-y-1.5">
              <Label htmlFor={`word-${field.key}`}>{field.label}</Label>
              <Input id={`word-${field.key}`} value={form[field.key]} aria-required={field.required} onChange={(event) => setForm({ ...form, [field.key]: event.target.value })} />
            </div>
          ))}
          {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
          <Button type="submit" className="w-full">
            Lưu từ
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
