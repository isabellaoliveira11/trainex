import { NavLink, Outlet, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { Bell, Dumbbell, BarChart3, User, Home } from "lucide-react"
import { cn } from "../../lib/utils"

const navItems = [
  { href: "/", label: "Início", icon: Home },
  { href: "/workout", label: "Treinos", icon: Dumbbell },
  { href: "/progress", label: "Progresso", icon: BarChart3 },
  { href: "/profile", label: "Perfil", icon: User },
]

export function AppLayout() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* HEADER FIXO NO TOPO */}
      <header className="sticky top-0 z-40 flex justify-between items-center px-5 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        
        {/* Logo da Marca */}
        <div 
          className="flex items-center gap-2 cursor-pointer" 
          onClick={() => navigate("/")}
        >
           <div className="w-8 h-8 bg-lime-600 rounded-lg flex items-center justify-center shadow-sm shadow-lime-600/20">
              <span className="text-white font-black text-xs">TX</span>
           </div>
           <h1 className="text-xl font-bold text-slate-800 tracking-tight">Trainex</h1>
        </div>

        {/* Área do Usuário */}
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600 relative">
            <Bell className="h-6 w-6" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </Button>
          
          {/* Avatar Genérico (Ícone) - Visual Profissional */}
          <div
            onClick={() => navigate("/profile")}
            className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-200 hover:text-slate-600 transition-colors"
          >
            <User size={18} strokeWidth={2.5} />
          </div>
        </div>
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="flex-grow overflow-y-auto pb-32">
        <Outlet />
      </div>

      {/* NAV INFERIOR FLUTUANTE */}
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md bg-white/90 backdrop-blur-xl border border-slate-200/60 shadow-2xl shadow-slate-200/50 rounded-2xl z-50">
        <nav className="flex justify-around items-center py-3">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  "flex flex-col items-center justify-center gap-1 transition-all duration-200 px-2",
                  isActive
                    ? "text-lime-600 scale-105"
                    : "text-slate-400 hover:text-slate-600"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon
                    size={24}
                    strokeWidth={isActive ? 2.5 : 2}
                    className={cn(
                      "transition-colors",
                      isActive ? "fill-lime-100" : ""
                    )}
                  />
                  <span className={cn("text-[10px] font-medium", isActive ? "font-bold" : "")}>
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </footer>
    </div>
  )
}