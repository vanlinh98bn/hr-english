import { useEffect, useState } from 'react'
import type { LearningContent } from '@/types/content'

let cache: LearningContent | null = null
let pending: Promise<LearningContent> | null = null

async function loadContent(): Promise<LearningContent> {
  const [lessons, grammar, questions, emails, readings, templates] = await Promise.all([
    import('@/data/generated/lessons.json'),
    import('@/data/generated/grammar.json'),
    import('@/data/generated/questions.json'),
    import('@/data/generated/emails.json'),
    import('@/data/generated/readings.json'),
    import('@/data/generated/templates.json'),
  ])
  // JSON imports widen literal types ("choice" becomes string), so the shape is asserted once here.
  return {
    lessons: lessons.default,
    grammar: grammar.default,
    questions: questions.default,
    emails: emails.default,
    readings: readings.default,
    templates: templates.default,
  } as LearningContent
}

export function useContent() {
  const [content, setContent] = useState(cache)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (cache) return
    let mounted = true
    pending ??= loadContent()
    pending.then(
      (loaded) => {
        cache = loaded
        if (mounted) setContent(loaded)
      },
      () => {
        pending = null
        if (mounted) setFailed(true)
      },
    )
    return () => {
      mounted = false
    }
  }, [])

  return { content, failed }
}
