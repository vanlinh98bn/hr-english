import { Link, NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/components/layout/navigation'
import { cn } from '@/lib/utils'

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3 rounded-lg px-3 py-1 outline-none focus-visible:ring-2 focus-visible:ring-sidebar-primary">
      <span className="grid size-9 place-items-center rounded-xl bg-sidebar-primary text-sm font-bold text-sidebar-primary-foreground" aria-hidden>
        CE
      </span>
      <span className="leading-tight font-semibold text-sidebar-accent-foreground">
        Career English AI
        <span className="block text-xs font-normal text-sidebar-foreground">Tiếng Anh cho người làm HR</span>
      </span>
    </Link>
  )
}

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Menu chính" className="flex flex-col gap-0.5">
      {NAV_ITEMS.map(({ to, label, labelVi, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition-colors outline-none hover:bg-sidebar-accent/60 focus-visible:ring-2 focus-visible:ring-sidebar-primary',
              isActive ? 'bg-sidebar-accent font-semibold text-sidebar-accent-foreground' : 'text-sidebar-foreground',
            )
          }
        >
          <Icon className="size-[18px] shrink-0" aria-hidden />
          <span className="leading-tight">
            {label}
            <span className="block text-xs font-normal text-sidebar-foreground/90">{labelVi}</span>
          </span>
        </NavLink>
      ))}
    </nav>
  )
}
