import { useNavigate } from "react-router-dom"
import { Button } from "../../components/ui/button"
import { Share2, Home, Flame, Clock, Trophy, Dumbbell, Zap, CalendarDays, Check } from "lucide-react"

export function WorkoutFinished() {
  const navigate = useNavigate()

  // DADOS MOCKADOS
  const stats = {
    calories: 470,
    duration: "45 min",
    tonnage: "3.2 ton",
    exercises: 8
  }

  // Simulação dos dias da semana
  const weekProgress = [
    { day: "D", status: "missed" },
    { day: "S", status: "done" },
    { day: "T", status: "done" },
    { day: "Q", status: "done" },
    { day: "Q", status: "today" },
    { day: "S", status: "future" },
    { day: "S", status: "future" },
  ]

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Trainex - Treino Concluído',
          text: `Acabei de finalizar meu treino! 🔥 ${stats.calories}kcal queimadas. Foco total!`,
          url: window.location.href,
        })
      } catch (error) {
        console.log('Error sharing:', error)
      }
    } else {
      alert("📸 Tire um print dessa tela!")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      
      <main className="flex-grow flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto">
        
        {/* Ícone Principal */}
        <div className="mb-6 relative flex items-center justify-center">
            <div className="absolute w-32 h-32 bg-lime-100 rounded-full animate-ping opacity-20"></div>
            <div className="w-24 h-24 bg-gradient-to-tr from-lime-400 to-lime-600 rounded-full flex items-center justify-center shadow-xl shadow-lime-500/30 relative z-10">
                <Trophy size={40} className="text-white fill-white" strokeWidth={1.5} />
            </div>
            <Zap size={24} className="text-yellow-400 fill-yellow-400 absolute -top-2 -right-2 rotate-12 drop-shadow-sm animate-bounce" style={{ animationDuration: '2s' }}/>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900 mb-2 text-center tracking-tight">
          Treino finalizado!
        </h1>
        <p className="text-slate-500 text-center mb-8 font-medium text-base">
          Você está construindo disciplina. Continue assim.
        </p>

        {/* === CARD DE ESTATÍSTICAS === */}
        <div className="w-full bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-lime-400 to-lime-600"></div>

            {/* Frequência Semanal */}
            <div className="mb-8">
                <div className="flex items-center gap-2 mb-3">
                    <CalendarDays size={18} className="text-slate-400" />
                    <span className="text-sm font-semibold text-slate-500">Frequência semanal</span>
                </div>
                
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-100">
                    {weekProgress.map((item, index) => {
                        let bgClass = "bg-white border-slate-200 text-slate-300"
                        let content = item.day

                        if (item.status === "done") {
                            bgClass = "bg-lime-500 border-lime-500 text-white shadow-sm shadow-lime-500/30"
                        } else if (item.status === "today") {
                            bgClass = "bg-lime-600 border-lime-600 text-white ring-2 ring-lime-200 ring-offset-1 scale-110"
                            content = <Check size={12} strokeWidth={4} /> as any
                        } else if (item.status === "missed") {
                             bgClass = "bg-slate-100 border-slate-200 text-slate-300"
                        }

                        return (
                            <div key={index} className="flex flex-col items-center gap-1">
                                <div className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold transition-all ${bgClass}`}>
                                    {content}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>

            {/* Stats Principais */}
            <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Calorias */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="p-2 bg-red-100 rounded-full text-red-600 mb-2">
                        <Flame size={20} fill="currentColor" />
                    </div>
                    <span className="text-2xl font-bold text-slate-900">{stats.calories}</span>
                    <span className="text-sm text-slate-500">Calorias</span>
                </div>

                {/* Duração */}
                <div className="flex flex-col items-center justify-center p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="p-2 bg-blue-100 rounded-full text-blue-600 mb-2">
                        <Clock size={20} />
                    </div>
                    <span className="text-2xl font-bold text-slate-900">45 <span className="text-base font-normal text-slate-500">min</span></span>
                    <span className="text-sm text-slate-500">Duração</span>
                </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center mb-6">
                 <span className="text-sm font-semibold text-slate-500">Volume total</span>
                 <div className="flex items-center gap-2">
                    <Dumbbell size={18} className="text-slate-400"/>
                    <span className="text-lg font-bold text-slate-800">{stats.tonnage}</span>
                 </div>
            </div>

            {/* MUDANÇA AQUI: Botão Compartilhar agora DENTRO do card */}
            <Button 
                onClick={handleShare}
                className="w-full bg-lime-600 hover:bg-lime-700 text-white font-bold h-14 rounded-2xl shadow-lg shadow-lime-600/20 flex items-center justify-center gap-2 text-lg transition-transform active:scale-95"
            >
                <Share2 size={20} strokeWidth={2.5} /> Compartilhar
            </Button>

        </div>

      </main>

      {/* Footer Fixo apenas com o botão Voltar */}
      <footer className="p-6 bg-white border-t border-slate-100 z-30 pb-8">
        <div className="max-w-md mx-auto">
            <Button 
                variant="ghost"
                onClick={() => navigate("/")}
                className="w-full text-slate-500 hover:text-slate-900 font-bold h-12 rounded-xl"
            >
                <Home size={18} className="mr-2" /> Voltar ao início
            </Button>
        </div>
      </footer>
    </div>
  )
}