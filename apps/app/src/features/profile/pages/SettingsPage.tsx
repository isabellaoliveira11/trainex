import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Bell, Moon, Volume2 } from "lucide-react"
import { supabase } from "../../../lib/supabaseClient"

export function SettingsPage() {
  const navigate = useNavigate()
  
  const [prefs, setPrefs] = useState({
    notifications: true,
    darkMode: false,
    sound: true
  })

  useEffect(() => {
    const saved = localStorage.getItem('app_preferences')
    if (saved) {
      setPrefs(JSON.parse(saved))
    }
  }, [])

  const toggle = (key: keyof typeof prefs) => {
    const newPrefs = { ...prefs, [key]: !prefs[key] }
    setPrefs(newPrefs)
    localStorage.setItem('app_preferences', JSON.stringify(newPrefs))
    
    updateProfilePrefs(newPrefs)
  }

  const updateProfilePrefs = async (newPrefs: any) => {
    const { data: { user } } = await supabase.auth.getUser()
    if(user) {
        await supabase.from('profiles').update({ preferences: newPrefs }).eq('id', user.id)
    }
  }

  const Switch = ({ active, onClick }: { active: boolean, onClick: () => void }) => (
    <div 
      onClick={onClick}
      className={`w-12 h-7 rounded-full flex items-center p-1 cursor-pointer transition-colors duration-300 ${active ? 'bg-emerald-500' : 'bg-slate-300'}`}
    >
      <div className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform duration-300 ${active ? 'translate-x-5' : 'translate-x-0'}`} />
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-fade-in">
       <header className="bg-white px-4 py-4 flex items-center gap-4 border-b border-slate-100 sticky top-0">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Preferências</h1>
      </header>

      <main className="p-6 space-y-6">
        
        {/* Seção Notificações */}
        <div>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 mb-2">Geral</h2>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden divide-y divide-slate-100">
                
                <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Bell size={20}/></div>
                        <div>
                            <p className="font-bold text-slate-800 text-sm">Notificações</p>
                            <p className="text-xs text-slate-400">Lembretes de treino</p>
                        </div>
                    </div>
                    <Switch active={prefs.notifications} onClick={() => toggle('notifications')} />
                </div>

                <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Volume2 size={20}/></div>
                        <div>
                            <p className="font-bold text-slate-800 text-sm">Sons e Efeitos</p>
                            <p className="text-xs text-slate-400">Barulho do timer</p>
                        </div>
                    </div>
                    <Switch active={prefs.sound} onClick={() => toggle('sound')} />
                </div>

            </div>
        </div>

        {/* Seção Aparência */}
        <div>
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1 mb-2">Aparência</h2>
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-slate-100 text-slate-600 rounded-lg"><Moon size={20}/></div>
                        <div>
                            <p className="font-bold text-slate-800 text-sm">Modo Escuro</p>
                            <p className="text-xs text-slate-400">Economiza bateria</p>
                        </div>
                    </div>
                    <Switch active={prefs.darkMode} onClick={() => toggle('darkMode')} />
                </div>
            </div>
        </div>

      </main>
    </div>
  )
}