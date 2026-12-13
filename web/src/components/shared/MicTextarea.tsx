import { Mic, Square } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { toWords } from '@/lib/speech'

interface Props {
  value: string
  onChange: (text: string) => void
  label: string
  placeholder?: string
  rows?: number
  onListeningChange?: (listening: boolean) => void
  /** Set to false when the text is not stored between visits. */
  autoSaved?: boolean
}

/** Text box that can also be filled by speaking. New speech is appended to existing text. */
export function MicTextarea({ value, onChange, label, placeholder = 'Nói hoặc gõ bằng tiếng Anh...', rows = 5, onListeningChange, autoSaved = true }: Props) {
  const before = useRef('')
  const { supported, listening, start, stop } = useSpeechRecognition({
    continuous: true,
    onText: (text) => onChange([before.current, text].filter(Boolean).join(' ')),
  })

  useEffect(() => {
    onListeningChange?.(listening)
  }, [listening, onListeningChange])

  const toggle = () => {
    if (listening) stop()
    else {
      before.current = value.trim()
      start()
    }
  }

  return (
    <div className="space-y-2.5">
      <Textarea aria-label={label} value={value} rows={rows} readOnly={listening} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} className="bg-card text-base leading-relaxed" />
      <div className="flex flex-wrap items-center gap-3">
        {supported && (
          <Button type="button" variant={listening ? 'destructive' : 'secondary'} onClick={toggle}>
            {listening ? <Square aria-hidden /> : <Mic aria-hidden />}
            {listening ? 'Dừng' : value ? 'Nói tiếp' : 'Nói'}
          </Button>
        )}
        <span className="text-sm text-muted-foreground" aria-live="polite">
          {listening ? 'Đang nghe, bạn cứ nói...' : `${toWords(value).length} từ${value && autoSaved ? ' · đã tự lưu' : ''}`}
        </span>
      </div>
    </div>
  )
}
