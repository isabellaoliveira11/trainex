import { NavLink, Outlet } from "react-router-dom";
import { Button } from "../ui/button";
// AQUI ESTÁ A CORREÇÃO: Adicionando o ícone 'Home'
import { Bell, Dumbbell, BarChart3, User, Home } from "lucide-react";
import { cn } from "../../lib/utils";

// --- DADOS FALSOS (MOCK DATA) ---
const userImageUrl = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=facearea&facepad=2&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
// ---------------------------------

const navItems = [
    // E AQUI ESTÁ A MUDANÇA: Usando o ícone correto
    { href: "/", label: "Início", icon: Home },
    { href: "/workout", label: "Treino", icon: Dumbbell }, // Usando Dumbbell temporariamente
    { href: "/progress", label: "Progresso", icon: BarChart3 },
    { href: "/profile", label: "Perfil", icon: User },
];

export function AppLayout() {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col font-sans">
            <header className="flex justify-between items-center p-4">
                <h1 className="text-2xl font-bold">Trainex</h1>
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon">
                        <Bell className="h-6 w-6 text-muted-foreground" />
                    </Button>
                    {/* FOTO DO USUÁRIO ADICIONADA */}
                    <img src={userImageUrl} alt="Foto do usuário" className="w-8 h-8 rounded-full" />
                </div>
            </header>

            {/* O Outlet renderiza a página atual (HomePage, etc.) */}
            <Outlet />

            {/* BARRA DE NAVEGAÇÃO COM ÍCONES MAIS VISUAIS */}
            <footer className="sticky bottom-0 w-full bg-card border-t border-border p-2">
                <div className="flex justify-around items-center">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.label}
                            to={item.href}
                            className={({ isActive }) =>
                                cn(
                                    "flex flex-col h-auto items-center gap-1 p-2 rounded-md",
                                    isActive
                                        ? "text-primary"
                                        : "text-muted-foreground hover:text-primary/80"
                                )
                            }
                        >
                            <item.icon className="h-6 w-6" />
                            <span className="text-xs font-semibold">{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </footer>
        </div>
    );
}

