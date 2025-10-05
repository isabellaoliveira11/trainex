import { NavLink, Outlet } from "react-router-dom"
import { Button } from "../ui/button"
import { Bell, Dumbbell, BarChart3, User, Home } from "lucide-react"
import { cn } from "../../lib/utils"

const userImageUrl =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=facearea&facepad=2"

const navItems = [
  { href: "/", label: "Início", icon: Home },
  { href: "/workout", label: "Treinos", icon: Dumbbell },
  { href: "/progress", label: "Progresso", icon: BarChart3 },
  { href: "/profile", label: "Perfil", icon: User },
]

export function AppLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100 text-slate-900">
      {/* HEADER */}
      <header className="flex justify-between items-center p-4 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <h1 className="text-2xl font-bold text-lime-600">FitIA</h1>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-6 w-6 text-slate-600" />
          </Button>
          <img
            src={userImageUrl}
            alt="Usuário"
            className="w-9 h-9 rounded-full border border-slate-200"
          />
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="flex-grow overflow-y-auto pb-28">
        <Outlet />
      </div>

      {/* NAV INFERIOR */}
      <footer className="fixed bottom-4 left-1/2 -translate-x-1/2 w-[92%] max-w-md bg-white/90 backdrop-blur-md border border-slate-200/60 shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-2xl z-50">
        <nav className="flex justify-around items-center py-2">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 transition-all duration-200 text-xs font-medium",
                  isActive
                    ? "text-lime-600 scale-105"
                    : "text-slate-500 hover:text-lime-500"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    size={22}
                    className={cn(
                      "transition-colors",
                      isActive ? "text-lime-600" : "text-slate-400"
                    )}
                  />
                  {item.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </footer>
    </div>
  )
}
