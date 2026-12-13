import { CircleAlert, Info, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { useContent } from '@/hooks/useContent'
import type { LearningContent } from '@/types/content'

export function LoadingState() {
  return (
    <div role="status" aria-label="Đang tải" className="space-y-4">
      <Skeleton className="h-9 w-64 max-w-full" />
      <Skeleton className="h-40 w-full rounded-2xl" />
      <Skeleton className="h-40 w-full rounded-2xl" />
    </div>
  )
}

export function ErrorState({ message }: { message: string }) {
  return (
    <div role="alert" className="mx-auto flex max-w-md flex-col items-center gap-3 py-16 text-center">
      <CircleAlert className="size-8 text-destructive" aria-hidden />
      <p className="font-medium">{message}</p>
      <Button variant="outline" onClick={() => window.location.reload()}>
        Tải lại trang
      </Button>
    </div>
  )
}

/** Renders children once the learning content is ready, with shared loading and error states. */
export function ContentGate({ children }: { children: (content: LearningContent) => ReactNode }) {
  const { content, failed } = useContent()
  if (failed) return <ErrorState message="Không tải được nội dung học. Kiểm tra mạng rồi thử lại; tiến độ của bạn vẫn còn." />
  if (!content) return <LoadingState />
  return <>{children(content)}</>
}

export function EmptyState({ icon: Icon, title, children }: { icon: LucideIcon; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-12 text-center">
      <Icon className="size-8 text-ring" aria-hidden />
      <p className="text-base font-semibold">{title}</p>
      <div className="max-w-md space-y-4 text-sm text-muted-foreground">{children}</div>
    </div>
  )
}

/** States plainly what is not available yet, so nothing looks like a working AI feature when it is not. */
export function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex gap-3 rounded-2xl bg-warning-soft px-4 py-3.5 text-sm">
      <Info className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden />
      <div>
        <p className="font-semibold text-warning">{title}</p>
        <div className="mt-0.5 text-foreground/80">{children}</div>
      </div>
    </div>
  )
}
