import { SentencePractice } from '@/components/shared/SentencePractice'
import type { GrammarUnit } from '@/types/content'

export function GrammarView({ unit }: { unit: GrammarUnit }) {
  return (
    <div className="space-y-6">
      <p>{unit.whenVi}</p>
      <section>
        <h3 className="mb-2 font-semibold">Công thức</h3>
        <ul className="space-y-1.5 rounded-xl bg-secondary/60 p-4">
          {unit.formulas.map((formula) => (
            <li key={formula}>{formula}</li>
          ))}
        </ul>
      </section>
      <section>
        <h3 className="mb-1 font-semibold">Ví dụ</h3>
        <ul className="divide-y">
          {unit.examples.map((example) => (
            <SentencePractice key={example.en} sentence={example} />
          ))}
        </ul>
      </section>
      <section>
        <h3 className="mb-2 font-semibold">Lỗi hay gặp</h3>
        <ul className="space-y-3">
          {unit.mistakes.map((mistake) => (
            <li key={mistake.wrong}>
              <p lang="en" className="text-destructive line-through">{mistake.wrong}</p>
              <p lang="en" className="font-medium text-success">{mistake.right}</p>
              {mistake.whyVi && <p className="text-sm text-muted-foreground">{mistake.whyVi}</p>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
