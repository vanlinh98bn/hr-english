import { Languages, Play, Square } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { isLearner } from '@/data/simulations'
import { speak, stopSpeaking } from '@/lib/speech'
import { useLearner } from '@/lib/store'
import { cn } from '@/lib/utils'
import type { Dialogue } from '@/types/content'

export function DialogueView({ dialogue }: { dialogue: Dialogue }) {
  const { speechRate, accent } = useLearner().settings
  const [showVi, setShowVi] = useState(false)
  const [playing, setPlaying] = useState<number | null>(null)
  /** Increases on stop, so callbacks of a cancelled playback are ignored. */
  const run = useRef(0)

  useEffect(
    () => () => {
      run.current += 1
      stopSpeaking()
    },
    [],
  )

  const playFrom = (index: number, id: number) => {
    if (run.current !== id) return
    const line = dialogue.lines[index]
    if (!line) return setPlaying(null)
    setPlaying(index)
    speak(line.en, { rate: speechRate, accent, secondVoice: !isLearner(line.speaker), onEnd: () => playFrom(index + 1, id) })
  }

  const toggle = () => {
    run.current += 1
    if (playing !== null) {
      stopSpeaking()
      setPlaying(null)
    } else playFrom(0, run.current)
  }

  return (
    <div>
      <p className="mb-3 text-muted-foreground">{dialogue.contextVi}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size="sm" onClick={toggle}>
          {playing !== null ? <Square aria-hidden /> : <Play aria-hidden />}
          {playing !== null ? 'Dừng' : 'Nghe cả đoạn'}
        </Button>
        <Button type="button" variant="outline" size="sm" aria-pressed={showVi} onClick={() => setShowVi(!showVi)}>
          <Languages aria-hidden /> {showVi ? 'Ẩn tiếng Việt' : 'Hiện tiếng Việt'}
        </Button>
      </div>
      <ol className="space-y-2.5">
        {dialogue.lines.map((line, index) => {
          const mine = isLearner(line.speaker)
          return (
            <li key={index} className={cn('flex', mine && 'justify-end')}>
              <div className={cn('flex max-w-[92%] items-start gap-1 rounded-2xl py-2 pr-1 pl-4 sm:max-w-[80%]', mine ? 'bg-secondary' : 'border bg-card', playing === index && 'ring-2 ring-ring')}>
                <div className="py-1">
                  <p className="text-xs font-semibold text-muted-foreground">{line.speaker}</p>
                  <p lang="en">{line.en}</p>
                  {showVi && <p className="mt-0.5 text-sm text-muted-foreground">{line.vi}</p>}
                </div>
                <SpeakButton text={line.en} secondVoice={!mine} />
              </div>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
