import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'
import { stopSpeaking } from '@/lib/speech'

// The Web Speech recognition API is not part of the TypeScript DOM library.
interface RecognitionEvent {
  resultIndex: number
  results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }>
}
interface Recognition {
  lang: string
  interimResults: boolean
  continuous: boolean
  onresult: ((event: RecognitionEvent) => void) | null
  onerror: ((event: { error: string }) => void) | null
  onend: (() => void) | null
  start(): void
  stop(): void
  abort(): void
}
type RecognitionConstructor = new () => Recognition

const speechWindow = window as unknown as { SpeechRecognition?: RecognitionConstructor; webkitSpeechRecognition?: RecognitionConstructor }
const RecognitionApi = speechWindow.SpeechRecognition ?? speechWindow.webkitSpeechRecognition

const ERROR_MESSAGES: Record<string, string> = {
  'not-allowed': 'Chưa được phép dùng micro. Bấm biểu tượng cạnh địa chỉ web để cho phép.',
  'service-not-allowed': 'Trình duyệt đang chặn nhận dạng giọng nói.',
  'audio-capture': 'Không tìm thấy micro, hoặc micro đang bị ứng dụng khác dùng.',
  network: 'Nhận dạng giọng nói cần có mạng.',
}

interface Options {
  /** Keep listening through pauses until the learner presses stop. */
  continuous?: boolean
  onText: (text: string) => void
}

export function useSpeechRecognition({ continuous = false, onText }: Options) {
  const [listening, setListening] = useState(false)
  const active = useRef<Recognition | null>(null)
  const wanted = useRef(false)
  const handler = useRef(onText)
  useEffect(() => {
    handler.current = onText
  }, [onText])

  const stop = useCallback(() => {
    wanted.current = false
    active.current?.stop()
  }, [])

  const start = useCallback(() => {
    if (!RecognitionApi) {
      toast.error('Trình duyệt này chưa nhận giọng nói. Hãy dùng Chrome, Edge, Safari, hoặc gõ câu trả lời.')
      return false
    }
    active.current?.abort()
    stopSpeaking()
    const recognition = new RecognitionApi()
    recognition.lang = 'en-US'
    recognition.interimResults = true
    recognition.continuous = continuous
    let finalText = ''
    let interimText = ''
    recognition.onresult = (event) => {
      interimText = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i]
        if (result.isFinal) finalText += `${result[0].transcript.trim()} `
        else interimText += result[0].transcript
      }
      if (active.current === recognition) handler.current(`${finalText}${interimText}`.trim())
    }
    recognition.onerror = (event) => {
      const message = ERROR_MESSAGES[event.error]
      if (message) {
        wanted.current = false
        toast.error(message)
      }
    }
    recognition.onend = () => {
      if (active.current !== recognition) return
      if (wanted.current && continuous) {
        // Mobile browsers stop after a pause; carry the text over and resume.
        if (interimText) finalText += `${interimText.trim()} `
        interimText = ''
        try {
          recognition.start()
          return
        } catch {
          // Fall through and report that listening ended.
        }
      }
      wanted.current = false
      active.current = null
      setListening(false)
    }
    active.current = recognition
    wanted.current = true
    try {
      recognition.start()
      setListening(true)
      return true
    } catch {
      wanted.current = false
      active.current = null
      toast.error('Không bật được micro, hãy thử lại.')
      return false
    }
  }, [continuous])

  useEffect(
    () => () => {
      wanted.current = false
      const recognition = active.current
      active.current = null
      recognition?.abort()
    },
    [],
  )

  return { supported: Boolean(RecognitionApi), listening, start, stop }
}
