import { Menu } from 'lucide-react'
import { Suspense, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { MOBILE_ITEMS } from '@/components/layout/navigation'
import { Brand, SidebarNav } from '@/components/layout/SidebarNav'
import { LoadingState } from '@/components/shared/States'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { stopSpeaking } from '@/lib/speech'
import { useSaveFailed } from '@/lib/store'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const saveFailed = useSaveFailed()

  useEffect(() => {
    window.scrollTo(0, 0)
    return stopSpeaking
  }, [pathname])

  return (
    <div className="min-h-dvh">
      <a href="#main" onClick={(event) => { event.preventDefault(); document.getElementById('main')?.focus() }} className="sr-only z-50 rounded-lg bg-card px-4 py-2 focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
        Đến nội dung chính
      </a>
      <aside className="fixed inset-y-0 left-0 hidden w-66 flex-col gap-6 overflow-y-auto bg-sidebar px-3 py-5 lg:flex">
        <Brand />
        <SidebarNav />
      </aside>

      <div className="lg:pl-66">
        {saveFailed && (
          <p role="alert" className="bg-destructive px-4 py-2 text-center text-sm font-medium text-white">
            Trình duyệt không lưu được tiến độ (bộ nhớ đầy hoặc đang ở chế độ ẩn danh). Hãy tải bản sao lưu trong Settings.
          </p>
        )}
        <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-4 pt-6 pb-28 outline-none sm:px-6 lg:px-10 lg:pt-10 lg:pb-16">
          <Suspense fallback={<LoadingState />}>
            <Outlet />
          </Suspense>
        </main>
      </div>

      <nav aria-label="Menu nhanh" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-card pb-[env(safe-area-inset-bottom)] lg:hidden">
        {MOBILE_ITEMS.map(({ to, short, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => cn('flex h-16 flex-col items-center justify-center gap-1 text-xs outline-none focus-visible:bg-secondary', isActive ? 'font-semibold text-primary' : 'text-muted-foreground')}>
            <Icon className="size-5" aria-hidden /> {short}
          </NavLink>
        ))}
        <button type="button" onClick={() => setMenuOpen(true)} className="flex h-16 flex-col items-center justify-center gap-1 text-xs text-muted-foreground outline-none focus-visible:bg-secondary">
          <Menu className="size-5" aria-hidden /> Tất cả
        </button>
      </nav>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="gap-6 overflow-y-auto border-none bg-sidebar px-3 py-5 text-sidebar-accent-foreground">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Tất cả các mục của ứng dụng</SheetDescription>
          <div className="pr-10">
            <Brand />
          </div>
          <SidebarNav onNavigate={() => setMenuOpen(false)} />
        </SheetContent>
      </Sheet>
    </div>
  )
}
