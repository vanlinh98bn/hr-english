export interface Bilingual {
  en: string
  vi: string
}

export interface VocabularyItem extends Bilingual {
  example: string
}

export interface DialogueLine extends Bilingual {
  speaker: string
}

export interface Dialogue {
  contextVi: string
  lines: DialogueLine[]
}

export interface SourceLesson {
  id: string
  title: string
  titleVi: string
  goalVi: string
  vocabulary: VocabularyItem[]
  sentences: Bilingual[]
  dialogues: Dialogue[]
  notesVi: string[]
  writing: { promptVi: string; sample: string } | null
}

export interface ChoiceExercise {
  type: 'choice'
  prompt: string
  options: string[]
  answer: number
  explainVi: string
}

export interface OrderExercise {
  type: 'order'
  sentence: string
  vi: string
}

export type Exercise = ChoiceExercise | OrderExercise

export interface GrammarUnit {
  id: string
  title: string
  titleVi: string
  whenVi: string
  formulas: string[]
  examples: Bilingual[]
  mistakes: { wrong: string; right: string; whyVi: string }[]
  exercises: Exercise[]
  speaking: { promptVi: string; sample: string }[]
}

export type QuestionGroup = 'general' | 'experience' | 'technical' | 'situational' | 'closing' | 'ask-back'

export interface InterviewQuestion extends Bilingual {
  id: string
  group: QuestionGroup
  sample: string
  sampleVi: string
  keyPoints: string[]
  tipVi: string
  /** The sample contains details that the learner must verify against their real experience. */
  needsCheck: boolean
}

export interface ReadingQuestion {
  prompt: string
  options: string[]
  answer: number
  explainVi: string
}

export interface EmailTask {
  id: string
  group: string
  titleVi: string
  incoming: { from: string; subject: string; body: string; bodyVi: string }
  questions: ReadingQuestion[]
  phrases: Bilingual[]
  tipsVi: string[]
  taskVi: string
  checklist: string[]
  sample: string
}

export type ReadingBlock =
  | { type: 'text'; en: string; vi: string }
  | { type: 'table'; rows: { en: string; vi: string; value: string }[] }

export interface ReadingTask {
  id: string
  group: string
  titleVi: string
  docType: string
  title: string
  vocabulary: Bilingual[]
  blocks: ReadingBlock[]
  questions: ReadingQuestion[]
  tipsVi: string[]
}

export interface DocumentTemplate {
  id: string
  group: string
  title: string
  titleVi: string
  fields: { key: string; label: string; placeholder: string }[]
  body: string
}

export interface LearningContent {
  lessons: SourceLesson[]
  grammar: GrammarUnit[]
  questions: InterviewQuestion[]
  emails: EmailTask[]
  readings: ReadingTask[]
  templates: DocumentTemplate[]
}
