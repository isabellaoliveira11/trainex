import { 
  User, 
  Bell, 
  LogOut, 
  ChevronRight, 
  HelpCircle,
  Shield,
  Smartphone
} from "lucide-react"
import { Button } from "../../../components/ui/button"
import { useNavigate } from "react-router-dom"

export function ProfilePage() {
  const navigate = useNavigate()

  // DADOS MOCKADOS
  const user = {
    name: "Isabela Oliveira",
    email: "isabela@trainex.com",
    // level e avatarUrl removidos pois não serão mais usados
  }

  const menuItems = [
    { icon: User, label: "Dados Pessoais", desc: "Nome, peso, altura" },
    { icon: Bell, label: "Notificações", desc: "Lembretes de treino" },
    { icon: Smartphone, label: "Preferências do App", desc: "Tema, sons" },
    { icon: Shield, label: "Privacidade", desc: "Senha e segurança" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-24">
      
      {/* === HEADER DO PERFIL (Sem a foto) === */}
      <header className="bg-white px-6 pt-10 pb-8 border-b border-slate-100 sticky top-0 z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* A seção da foto e do nível foi removida daqui */}

          <h1 className="text-xl font-bold text-slate-900">{user.name}</h1>
          <p className="text-sm text-slate-500">{user.email}</p>
        </div>

        {/* Status de Treino Rápido */}
        <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
                <span className="block text-lg font-bold text-slate-900">142</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Treinos</span>
            </div>
            <div className="text-center border-l border-r border-slate-100">
                <span className="block text-lg font-bold text-slate-900">4</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Semanas</span>
            </div>
            <div className="text-center">
                <span className="block text-lg font-bold text-slate-900">68kg</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Atual</span>
            </div>
        </div>
      </header>

      <main className="p-6 space-y-6">
        
        {/* === MENU DE CONFIGURAÇÕES === */}
        <div className="space-y-1">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 mb-2">Conta</h2>
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-50">
                {menuItems.map((item, index) => (
                    <button 
                        key={index}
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
                onClick={() => navigate("/login")}
                className="w-full p-4 rounded-2xl border border-transparent flex items-center justify-center gap-2 text-red-500 hover:bg-red-50 transition font-medium text-sm"
            >
                <LogOut size={18} />
                Sair da conta
            </button>
        </div>

        <div className="text-center pt-4 pb-2">
            <p className="text-[10px] text-slate-400 font-medium">Versão 1.0.2 (Build 240)</p>
        </div>

      </main>
    </div>
  )
}