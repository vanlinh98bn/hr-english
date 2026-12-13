import { Volume2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { speak } from '@/lib/speech'
import { useLearner } from '@/lib/store'

interface Props {
  text: string
  slow?: boolean
  secondVoice?: boolean
  label?: string
  className?: string
}

export function SpeakButton({ text, slow = false, secondVoice, label, className }: Props) {
  const { speechRate, accent } = useLearner().settings
  return (
    <Button
      type="button"
      variant={label ? 'outline' : 'ghost'}
      size={label ? 'sm' : 'icon'}
      className={className}
      aria-label={label ? undefined : `Nghe: ${text.slice(0, 60)}`}
      onClick={() => speak(text, { rate: slow ? Math.max(0.5, speechRate - 0.25) : speechRate, accent, secondVoice })}
    >
      <Volume2 aria-hidden />
      {label}
    </Button>
  )
}
