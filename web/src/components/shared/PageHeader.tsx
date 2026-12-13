import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface Props {
  title: string
  subtitle?: ReactNode
  back?: { to: string; label: string }
  action?: ReactNode
}

export function PageHeader({ title, subtitle, back, action }: Props) {
  return (
    <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0 max-w-2xl">
        {back && (
          <Link to={back.to} className="mb-3 inline-flex items-center gap-1.5 py-1 text-sm font-medium text-muted-foreground hover:text-foreground">
            <ArrowLeft className="size-4" aria-hidden /> {back.label}
          </Link>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-balance sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1.5 text-pretty text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
