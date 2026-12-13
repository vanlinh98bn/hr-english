import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

export function ProgressBar({ value, max, label, className }: { value: number; max: number; label: string; className?: string }) {
  const percent = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0
  return <Progress value={percent} aria-label={label} className={cn('h-2', className)} />
}
