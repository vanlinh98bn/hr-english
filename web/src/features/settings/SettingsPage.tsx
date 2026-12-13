import { Download, Upload } from 'lucide-react'
import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { toast } from 'sonner'
import { PageHeader } from '@/components/shared/PageHeader'
import { Panel } from '@/components/shared/Panel'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toDayKey } from '@/lib/date'
import { ACCENTS, availableAccents } from '@/lib/speech'
import { actions, defaultState, exportState, parseState, useLearner } from '@/lib/store'

const LEVELS = ['Elementary', 'Pre-intermediate', 'Intermediate', 'Upper-intermediate']
const MINUTES = [15, 30, 45, 60, 90]
const RATES = [
  { value: 0.7, label: 'Chậm' },
  { value: 0.85, label: 'Vừa' },
  { value: 1, label: 'Như người thật' },
]

export default function SettingsPage() {
  const { settings } = useLearner()
  const [accents, setAccents] = useState(availableAccents)
  const fileInput = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!('speechSynthesis' in window)) return
    // Voices load asynchronously. `onvoiceschanged` is used because Safari lacks addEventListener here.
    speechSynthesis.onvoiceschanged = () => setAccents(availableAccents())
    return () => {
      speechSynthesis.onvoiceschanged = null
    }
  }, [])

  const download = () => {
    const url = URL.createObjectURL(new Blob([exportState()], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = `career-english-${toDayKey()}.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  const restore = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target
    const file = input.files?.[0]
    if (!file) return
    const next = parseState(await file.text())
    input.value = ''
    if (!next) {
      toast.error('File này không phải bản sao lưu của Career English AI.')
      return
    }
    if (!window.confirm('Thay toàn bộ dữ liệu hiện tại bằng bản sao lưu này?')) return
    actions.replaceAll(next)
    toast.success('Đã khôi phục dữ liệu.')
  }

  const reset = () => {
    if (!window.confirm('Xóa toàn bộ tiến độ, từ vựng, bài làm và hồ sơ đã sửa? Không thể hoàn tác.')) return
    actions.replaceAll(defaultState)
    toast.success('Đã xóa dữ liệu học.')
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Thay đổi được lưu ngay." />
      <div className="max-w-2xl space-y-5">
        <Panel title="Việc học">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5 sm:col-span-2">
              <Label htmlFor="display-name">Tên hiển thị</Label>
              <Input id="display-name" value={settings.displayName} maxLength={40} onChange={(event) => actions.updateSettings({ displayName: event.target.value })} />
            </div>
            <Choice id="level" label="Trình độ hiện tại" value={settings.level} options={LEVELS.map((level) => ({ value: level, label: level }))} onChange={(level) => actions.updateSettings({ level })} />
            <Choice id="minutes" label="Mục tiêu mỗi ngày" value={String(settings.dailyMinutes)} options={MINUTES.map((n) => ({ value: String(n), label: `${n} phút` }))} onChange={(n) => actions.updateSettings({ dailyMinutes: Number(n) })} />
          </div>
        </Panel>
        <Panel title="Giọng đọc" hint="Đổi giọng để quen nghe nhiều kiểu tiếng Anh. Danh sách tùy theo máy và trình duyệt.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Choice
              id="accent"
              label="Giọng"
              value={settings.accent}
              options={ACCENTS.map(({ value, label }) => (accents.includes(value) ? { value, label } : { value, label: `${label}: máy chưa có`, disabled: true }))}
              onChange={(accent) => actions.updateSettings({ accent })}
            />
            <Choice id="rate" label="Tốc độ" value={String(settings.speechRate)} options={RATES.map((rate) => ({ value: String(rate.value), label: rate.label }))} onChange={(rate) => actions.updateSettings({ speechRate: Number(rate) })} />
          </div>
          <SpeakButton className="mt-4" text="Good morning. Could you tell me about your experience in human resources?" label="Nghe thử" />
        </Panel>
        <Panel title="Dữ liệu của bạn" hint="Tiến độ, từ vựng, bài làm và cài đặt nằm trong trình duyệt này, không cần đăng nhập. Xóa dữ liệu trình duyệt hoặc đổi máy sẽ mất, nên hãy tải bản sao lưu mỗi tuần.">
          <div className="flex flex-wrap gap-2">
            <Button onClick={download}>
              <Download aria-hidden /> Tải bản sao lưu
            </Button>
            <Button variant="outline" onClick={() => fileInput.current?.click()}>
              <Upload aria-hidden /> Khôi phục từ file
            </Button>
            <input ref={fileInput} type="file" accept="application/json,.json" className="hidden" aria-label="Chọn file sao lưu" onChange={(event) => void restore(event)} />
          </div>
          <div className="mt-6 border-t pt-5">
            <Button variant="destructive" onClick={reset}>
              Xóa toàn bộ dữ liệu học
            </Button>
          </div>
        </Panel>
      </div>
    </>
  )
}

interface ChoiceProps {
  id: string
  label: string
  value: string
  options: { value: string; label: string; disabled?: boolean }[]
  onChange: (value: string) => void
}

function Choice({ id, label, value, options, onChange }: ChoiceProps) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
