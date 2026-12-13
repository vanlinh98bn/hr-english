import { Mic, Square } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { SpeakButton } from '@/components/shared/SpeakButton'
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition'
import { compareSpeech } from '@/lib/speech'
import { cn } from '@/lib/utils'
import type { Bilingual } from '@/types/content'

export function SentencePractice({ sentence }: { sentence: Bilingual }) {
  const [heard, setHeard] = useState('')
  const { supported, listening, start, stop } = useSpeechRecognition({ onText: setHeard })
  const result = heard ? compareSpeech(sentence.en, heard) : null

  return (
    <li className="flex items-start gap-1 py-3">
      <div className="min-w-0 flex-1 pt-1.5">
        <p lang="en" className="font-medium">
          {result
            ? result.tokens.map((token, index) => (
                <span key={index} className={cn(token.matched ? 'text-success' : 'text-destructive underline decoration-dotted underline-offset-4')}>
                  {token.text}{' '}
                </span>
              ))
            : sentence.en}
        </p>
        <p className="text-sm text-muted-foreground">{sentence.vi}</p>
        {result && !listening && (
          <p className="mt-1 text-sm" role="status">
            Máy nghe được {result.score}% số từ{result.score < 80 ? '. Nghe lại rồi nói chậm các từ gạch chân.' : '.'}
          </p>
        )}
      </div>
      <SpeakButton text={sentence.en} />
      {supported && (
        <Button
          type="button"
          size="icon"
          variant={listening ? 'destructive' : 'secondary'}
          aria-label={listening ? 'Dừng' : `Nói thử: ${sentence.en}`}
          onClick={() => {
            if (listening) return stop()
            setHeard('')
            start()
          }}
        >
          {listening ? <Square aria-hidden /> : <Mic aria-hidden />}
        </Button>
      )}
    </li>
  )
}
