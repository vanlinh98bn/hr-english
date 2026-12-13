import { ArrowRight, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MicTextarea } from '@/components/shared/MicTextarea'
import { Panel } from '@/components/shared/Panel'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { Button } from '@/components/ui/button'
import { isLearner } from '@/data/simulations'
import { speak } from '@/lib/speech'
import { useLearner } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { Dialogue } from '@/types/content'

export function RolePlay({ dialogue, onFinish, onNext }: { dialogue: Dialogue; onFinish: () => void; onNext?: () => void }) {
  const { speechRate, accent } = useLearner().settings
  const [started, setStarted] = useState(false)
  const [position, setPosition] = useState(0)
  const [replies, setReplies] = useState<Record<number, string>>({})
  const [revealed, setRevealed] = useState(false)
  const line = dialogue.lines[position]
  const finished = position >= dialogue.lines.length
  const myTurn = line && isLearner(line.speaker)

  useEffect(() => {
    if (started && line && !myTurn) speak(line.en, { rate: speechRate, accent, secondVoice: true })
    // Speak once per line.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, position])

  const advance = () => {
    const next = position + 1
    setRevealed(false)
    setPosition(next)
    if (next >= dialogue.lines.length) onFinish()
  }

  if (!started) {
    return (
      <Panel title="Bối cảnh">
        <p>{dialogue.contextVi}</p>
        <Button size="lg" className="mt-5" onClick={() => setStarted(true)}>
          Bắt đầu
        </Button>
      </Panel>
    )
  }

  return (
    <div className="space-y-4">
      <p className="text-muted-foreground">{dialogue.contextVi}</p>
      <ol className="space-y-2.5">
        {dialogue.lines.slice(0, position).map((past, index) => {
          const mine = isLearner(past.speaker)
          return (
            <li key={index} className={cn('flex', mine && 'justify-end')}>
              <div className={cn('max-w-[88%] rounded-2xl px-4 py-2.5', mine ? 'bg-secondary' : 'border bg-card')}>
                <p className="text-xs font-semibold text-muted-foreground">{mine ? 'Bạn' : past.speaker}</p>
                <p lang="en">{(mine && replies[index]) || past.en}</p>
                {mine && replies[index] && (
                  <p lang="en" className="mt-1 text-sm text-muted-foreground">
                    Câu mẫu: {past.en}
                  </p>
                )}
              </div>
            </li>
          )
        })}
      </ol>
      {finished ? (
        <section className="rounded-2xl bg-success-soft p-5" role="status">
          <h2 className="font-semibold text-success">Xong kịch bản này</h2>
          <p className="mt-1">Diễn lại lần nữa mà không xem câu mẫu để nhớ lâu hơn.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {onNext && <Button onClick={onNext}>Kịch bản tiếp theo</Button>}
            <Button
              variant="outline"
              onClick={() => {
                setPosition(0)
                setReplies({})
              }}
            >
              <RotateCcw aria-hidden /> Diễn lại
            </Button>
          </div>
        </section>
      ) : myTurn ? (
        <Panel title="Đến lượt bạn" hint={`Ý cần nói: ${line.vi}`}>
          <MicTextarea key={position} label="Lời của bạn" rows={3} value={replies[position] ?? ''} onChange={(text) => setReplies((current) => ({ ...current, [position]: text }))} autoSaved={false} />
          {revealed && (
            <div className="mt-3 flex items-start gap-1 rounded-xl bg-muted py-2 pr-1 pl-4">
              <p lang="en" className="flex-1 py-2">{line.en}</p>
              <SpeakButton text={line.en} />
            </div>
          )}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button onClick={advance}>
              Tiếp tục <ArrowRight aria-hidden />
            </Button>
            {!revealed && (
              <Button variant="outline" onClick={() => setRevealed(true)}>
                Xem câu mẫu
              </Button>
            )}
          </div>
        </Panel>
      ) : (
        <Panel title={line.speaker}>
          <div className="flex items-start gap-1">
            <p lang="en" className="flex-1 pt-1.5 text-lg">{line.en}</p>
            <SpeakButton text={line.en} secondVoice />
          </div>
          <details key={position} className="mt-2 text-sm text-muted-foreground">
            <summary className="cursor-pointer py-1">Xem tiếng Việt</summary>
            {line.vi}
          </details>
          <Button className="mt-4" onClick={advance}>
            Tôi đã hiểu <ArrowRight aria-hidden />
          </Button>
        </Panel>
      )}
    </div>
  )
}
