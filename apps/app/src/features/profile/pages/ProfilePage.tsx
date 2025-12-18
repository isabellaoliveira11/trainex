import { useEffect, useState } from "react"
import { 
  User, 
  Bell, 
  LogOut, 
  ChevronRight, 
  HelpCircle,
  Shield,
  Smartphone,
  Loader2,
  Scale 
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../../../lib/supabaseClient"

// Serviços
import { profileService } from "../services/profileService"
import { bodyService } from "../services/bodyService"
import { UserProfile } from "../types"

export function ProfilePage() {
  const navigate = useNavigate()

  // Estados
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [userEmail, setUserEmail] = useState<string>("") // <--- NOVO ESTADO PARA O EMAIL
  const [currentWeight, setCurrentWeight] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const stats = { workouts: 142, weeks: 4 }

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setIsLoading(true)

      // 1. Pega o usuário da Sessão (Auth) para ter o Email
      const { data: { user } } = await supabase.auth.getUser()
      if (user && user.email) {
        setUserEmail(user.email)
      }

      // 2. Busca o perfil (Nome, Avatar do banco de dados)
      const profileData = await profileService.getProfile()
      setProfile(profileData)

      // 3. Busca o peso
      const history = await bodyService.getHistory()
      if (history.length > 0) {
        setCurrentWeight(history[0].weight_kg)
      }

    } catch (error) {
      console.error("Erro ao carregar dados:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate("/login")
  }

  // --- MENU DE OPÇÕES ---
  const menuItems = [
    { icon: User, label: "Dados Pessoais", desc: "Informações do usuário", path: "/profile/data" },
    { icon: Scale, label: "Histórico de Medidas", desc: "Peso e circunferências", path: "/profile/measurements" },
    { icon: Bell, label: "Notificações", desc: "Lembretes de treino", path: "/profile/notifications" },
    { icon: Smartphone, label: "Preferências do App", desc: "Tema, sons", path: "/profile/settings" },
    { icon: Shield, label: "Privacidade", desc: "Senha e segurança", path: "/profile/security" },
  ]

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-emerald-600" size={32} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-24 animate-fade-in">
      
      {/* === HEADER === */}
      <header className="bg-white px-6 pt-10 pb-8 border-b border-slate-100 sticky top-0 z-10">
        <div className="flex flex-col items-center text-center">
          
          <div className="w-20 h-20 rounded-full bg-slate-100 mb-4 flex items-center justify-center overflow-hidden border-2 border-white shadow-sm">
            {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
                <User size={32} className="text-slate-300" />
            )}
          </div>

          <h1 className="text-xl font-bold text-slate-900">
            {profile?.full_name 
              || userEmail.split("@")[0] 
              || "Usuário"}
          </h1>

          <p className="text-sm text-slate-500 font-medium">
            {userEmail || "Carregando..."}
          </p>

        </div>

        {/* Status */}
        <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
                <span className="block text-lg font-bold text-slate-900">{stats.workouts}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Treinos</span>
            </div>
            
            <div className="text-center border-l border-r border-slate-100">
                <span className="block text-lg font-bold text-slate-900">{stats.weeks}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Semanas</span>
            </div>
            
            <div 
                onClick={() => navigate("/profile/measurements")}
                className="text-center cursor-pointer hover:bg-slate-50 rounded-lg transition-colors py-1 -my-1"
            >
                <span className="block text-lg font-bold text-emerald-600">
                    {currentWeight ? `${currentWeight}kg` : "--"}
                </span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-center gap-1">
                    Atual <ChevronRight size={10} />
                </span>
            </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        
        {/* === MENU === */}
        <div className="space-y-1">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 mb-2">Conta</h2>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
                {menuItems.map((item, index) => (
                    <button 
                        key={index}
                        onClick={() => navigate(item.path)}
                        className="w-full p-4 flex items-center justify-between hover:bg-slate-50 transition active:bg-slate-100"
                    >
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-500 flex items-center justify-center">
                                <item.icon size={16} />
                            </div>
                            <div className="text-left">
                                <p className="text-sm font-semibold text-slate-800">{item.label}</p>
                                <p className="text-[10px] text-slate-400">{item.desc}</p>
                            </div>
                        </div>
                        <ChevronRight size={16} className="text-slate-300" />
                    </button>
                ))}
            </div>
        </div>

        {/* === SUPORTE E SAÍDA === */}
        <div className="space-y-3 pt-2">
            <button className="w-full p-4 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:bg-slate-50">
                <div className="flex items-center gap-3">
                    <HelpCircle size={18} className="text-slate-400" />
                    <span className="text-sm font-medium text-slate-600">Ajuda e Suporte</span>
                </div>
            </button>

            <button 
                onClick={handleLogout}
                className="w-full p-4 rounded-2xl border border-transparent flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 transition font-medium text-sm"
            >
                <LogOut size={18} />
                Sair da conta
            </button>
        </div>

        <div className="text-center pt-4 pb-2">
            <p className="text-[10px] text-slate-400 font-medium">Versão 1.1.0 (Beta)</p>
        </div>

      </main>
    </div>
  )
}