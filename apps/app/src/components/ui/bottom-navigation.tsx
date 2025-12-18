import { NavLink } from "react-router-dom"
import { Home, Dumbbell, BarChart3, User } from "lucide-react"
import { cn } from "../../lib/utils"

const items = [
  { to: "/", label: "Início", icon: Home },
  { to: "/workout", label: "Treinos", icon: Dumbbell },
  { to: "/progress", label: "Progresso", icon: BarChart3 },
  { to: "/profile", label: "Perfil", icon: User },
]

export function BottomNavigation() {
  return (
    <nav
      className="
        fixed bottom-6 left-1/2 -translate-x-1/2
        w-[90%] max-w-md
        bg-[var(--color-card)]/90 backdrop-blur-xl
        border border-[var(--color-border)]
        shadow-xl
        rounded-2xl
        z-50
      "
    >
      <div className="flex justify-around items-center py-3 px-4">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-all duration-200",
                isActive
                  ? "text-[var(--color-primary)] scale-105"
                  : "text-[var(--color-muted)] hover:text-[var(--color-text)]"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 2}
                  className="transition-all"
                />
                <span className={cn(isActive && "font-semibold")}>
                  {label}
                </span>

                {isActive && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] mt-0.5" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
