import { toDayKey, weekDays } from '@/lib/date'
import { cn } from '@/lib/utils'

const LABELS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']

/** Minutes per day for the current week (one series), with the daily target as a hairline. */
export function WeekChart({ activity, target }: { activity: Record<string, number>; target: number }) {
  const days = weekDays()
  const today = toDayKey()
  const max = Math.max(target, ...days.map((day) => activity[day] ?? 0)) * 1.15
  return (
    <figure>
      <div className="relative">
        <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/50" style={{ bottom: `${(target / max) * 100}%` }}>
          <span className="absolute right-0 bottom-0.5 text-xs text-muted-foreground">Mục tiêu {target} phút</span>
        </div>
        <ul className="grid h-36 grid-cols-7 border-b">
          {days.map((day, index) => {
            const minutes = activity[day] ?? 0
            return (
              <li key={day} tabIndex={0} aria-label={`${LABELS[index]}: ${minutes} phút`} className="group/bar relative flex h-full items-end justify-center rounded-md outline-none hover:bg-muted/60 focus-visible:bg-muted">
                <span className="w-5 rounded-t-[4px] bg-chart-1" style={{ height: `${(minutes / max) * 100}%` }} />
                <span className="pointer-events-none absolute top-1 z-10 hidden rounded-md bg-foreground px-2 py-1 text-xs font-medium whitespace-nowrap text-background group-hover/bar:block group-focus-visible/bar:block">
                  {minutes} phút
                </span>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="mt-2 grid grid-cols-7 text-center text-xs" aria-hidden>
        {LABELS.map((label, index) => (
          <span key={label} className={cn(days[index] === today ? 'font-bold text-foreground' : 'text-muted-foreground')}>
            {label}
          </span>
        ))}
      </div>
    </figure>
  )
}
