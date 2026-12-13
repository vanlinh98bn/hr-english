import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** White rounded section with an optional heading: the basic surface of every page. */
export function Panel({ title, hint, action, className, children }: { title?: string; hint?: ReactNode; action?: ReactNode; className?: string; children: ReactNode }) {
  return (
    <section className={cn('rounded-2xl border bg-card p-5 sm:p-6', className)}>
      {title && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold">{title}</h2>
            {hint && <p className="mt-0.5 text-sm text-muted-foreground">{hint}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
