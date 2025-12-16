import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { 
  User, Settings, ChevronRight, LogOut, 
  Activity, Ruler, Calendar, MapPin, Dumbbell, Target 
} from "lucide-react"
import { supabase } from "../../../lib/supabaseClient"
import { profileService } from "../services/profileService"
import { UserProfile } from "../types"

export function ProfilePage() {
  const navigate = useNavigate()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const data = await profileService.getProfile()
      if (data) setProfile(data)
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    navigate("/login")
  }

  // Calcula idade baseado na data de nascimento
  const calculateAge = (birthDateString?: string) => {
    if (!birthDateString) return "--"
    const birth = new Date(birthDateString)
    const today = new Date()
    let age = today.getFullYear() - birth.getFullYear()
    const m = today.getMonth() - birth.getMonth()
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--
    }
    return age
  }

  if (loading) return <div className="flex justify-center p-10 text-slate-400">Carregando...</div>

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col pb-24 animate-fade-in transition-colors">
      
      {/* 1. CABEÇALHO */}
      <header className="pt-8 pb-6 px-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex flex-col items-center text-center">
        
        {/* Avatar */}
        <div className="w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-emerald-400 to-teal-500 mb-4 shadow-sm">
            <div className="w-full h-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden border-2 border-white dark:border-slate-900 relative">
                {profile?.avatar_url ? (
                    <img src={profile.avatar_url} className="w-full h-full object-cover" alt="Avatar" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-300 dark:text-slate-600">
                        <User size={48} />
                    </div>
                )}
            </div>
        </div>

        {/* Nome */}
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            {profile?.full_name || "Atleta Trainex"}
        </h1>

        {/* Badges do Onboarding (Nível e Objetivo) */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
            {profile?.level && (
                <span className="px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 text-xs font-bold uppercase tracking-wide border border-emerald-200 dark:border-emerald-800">
                    {profile.level}
                </span>
            )}
            {profile?.goal && (
                <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold uppercase tracking-wide border border-blue-100 dark:border-blue-800">
                    {profile.goal}
                </span>
            )}
        </div>

        {/* Informações Extras (Local e Frequência) */}
        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
            {profile?.location && (
                <div className="flex items-center gap-1">
                    <MapPin size={12} /> {profile.location}
                </div>
            )}
            {profile?.frequency && (
                <div className="flex items-center gap-1">
                    <Dumbbell size={12} /> {profile.frequency}
                </div>
            )}
        </div>
      </header>

      <main className="flex-1 p-6 space-y-6">

        {/* 2. STATS BAR */}
        <div className="grid grid-cols-3 gap-3">
            <StatsCard 
                icon={<Ruler size={18} />} 
                label="Altura" 
                value={profile?.height ? `${profile.height} cm` : "--"} 
            />
            <StatsCard 
                icon={<Calendar size={18} />} 
                label="Idade" 
                value={`${calculateAge(profile?.birth_date)} anos`} 
            />
            {/* Gênero (Novo) */}
            <StatsCard 
                icon={<User size={18} />} 
                label="Gênero" 
                value={profile?.gender === 'male' ? 'Masc.' : profile?.gender === 'female' ? 'Fem.' : '--'} 
            />
        </div>

        {/* 3. MENU DE OPÇÕES */}
        <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider ml-2">Conta</h3>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden divide-y divide-slate-50 dark:divide-slate-800 shadow-sm">
                
                <MenuItem 
                    icon={<User size={20} className="text-emerald-500" />}
                    title="Editar Perfil"
                    subtitle="Dados pessoais e foto"
                    onClick={() => navigate("/profile/edit")}
                />

                <MenuItem 
                    icon={<Activity size={20} className="text-blue-500" />}
                    title="Minhas Medidas"
                    subtitle="Acompanhar evolução"
                    onClick={() => navigate("/profile/measurements")}
                />

                {/* Exemplo: Botão para editar metas (futuro) */}
                <MenuItem 
                    icon={<Target size={20} className="text-purple-500" />}
                    title="Minhas Metas"
                    subtitle="Objetivo, Nível e Frequência"
                    onClick={() => alert("Em breve: Editar Metas")}
                />

            </div>
        </div>

        <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider ml-2">App</h3>
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden divide-y divide-slate-50 dark:divide-slate-800 shadow-sm">
                
                <MenuItem 
                    icon={<Settings size={20} className="text-slate-400" />}
                    title="Configurações"
                    onClick={() => {}}
                />
                
                <button 
                    onClick={handleLogout}
                    className="w-full flex items-center justify-between p-4 hover:bg-red-50 dark:hover:bg-red-900/10 transition-colors group"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-red-50 dark:bg-red-900/20 flex items-center justify-center text-red-500">
                            <LogOut size={20} />
                        </div>
                        <div className="text-left">
                            <p className="font-semibold text-red-600 dark:text-red-400">Sair da Conta</p>
                        </div>
                    </div>
                </button>

            </div>
        </div>

      </main>
    </div>
  )
}

// --- Componentes Auxiliares ---

function StatsCard({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <div className="bg-white dark:bg-slate-900 p-3 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col items-center justify-center gap-1 text-center">
            <div className="text-slate-400 dark:text-slate-500 mb-1">{icon}</div>
            <span className="text-sm font-bold text-slate-800 dark:text-white leading-tight truncate w-full">{value}</span>
            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase">{label}</span>
        </div>
    )
}

function MenuItem({ icon, title, subtitle, onClick }: { icon: any, title: string, subtitle?: string, onClick: () => void }) {
    return (
        <button 
            onClick={onClick} 
            className="w-full flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group"
        >
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center border border-slate-100 dark:border-slate-700">
                    {icon}
                </div>
                <div className="text-left">
                    <p className="font-semibold text-slate-900 dark:text-slate-100 text-sm">{title}</p>
                    {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
                </div>
            </div>
            <ChevronRight size={18} className="text-slate-300 dark:text-slate-600 group-hover:text-emerald-500 transition-colors" />
        </button>
    )
}