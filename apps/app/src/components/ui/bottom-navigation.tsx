import { useState } from "react"
import { Home, Dumbbell, BarChart3, User } from "lucide-react"
import { cn } from "../../lib/utils"
import { JSX } from "react/jsx-runtime"

type NavItem = "home" | "treinos" | "progresso" | "perfil"

export function BottomNavigation() {
  const [active, setActive] = useState<NavItem>("home")

  const items: { id: NavItem; label: string; icon: JSX.Element }[] = [
    { id: "home", label: "Início", icon: <Home size={22} /> },
    { id: "treinos", label: "Treinos", icon: <Dumbbell size={22} /> },
    { id: "progresso", label: "Progresso", icon: <BarChart3 size={22} /> },
    { id: "perfil", label: "Perfil", icon: <User size={22} /> },
  ]

  return (
    <nav
      className="
        fixed bottom-6 left-1/2 -translate-x-1/2
        w-[90%] max-w-md
        bg-red-500/80 text-white
        border border-red-600
        shadow-[0_4px_20px_rgba(255,0,0,0.3)]
        rounded-2xl
        z-[999]
        transition-all
      "
    >
      <div className="flex justify-around items-center py-3 px-4">
        {items.map((item) => {
          const isActive = active === item.id
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-all duration-200 text-xs font-medium",
                isActive
                  ? "text-yellow-200 scale-110"
                  : "text-white/80 hover:text-yellow-300"
              )}
            >
              <span
                className={cn(
                  "transition-colors",
                  isActive ? "text-yellow-200" : "text-white/70"
                )}
              >
                {item.icon}
              </span>
              {item.label}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
