import { ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'

export function Reveal({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="group/reveal rounded-xl border bg-card">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-4 py-2.5 font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown className="size-4 shrink-0 transition-transform group-open/reveal:rotate-180" aria-hidden />
      </summary>
      <div className="border-t px-4 py-4">{children}</div>
    </details>
  )
}
