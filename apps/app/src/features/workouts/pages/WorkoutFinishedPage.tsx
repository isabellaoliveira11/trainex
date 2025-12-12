import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../../components/ui/button"
import { Share2, Home, Flame, Clock, Trophy, Dumbbell, Zap, CalendarDays, Check, Loader2 } from "lucide-react"
import { workoutService } from "../services/workoutService"

export function WorkoutFinished() {
  const navigate = useNavigate()
  
  const [stats, setStats] = useState({
    calories: 0,
    duration: "--",
    tonnage: "0 ton",
    exercises: 0,
    streak: 1
  })
  
  // Estado para guardar quais dias da semana tiveram treino real (0=Dom, 1=Seg...)
  const [activeDays, setActiveDays] = useState<number[]>([]) 
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    loadAllData();
  }, [])

  const loadAllData = async () => {
    try {
      // Carrega resumo E histórico da semana em paralelo
      const [summary, weekActivity] = await Promise.all([
        workoutService.getLastSessionSummary(),
        workoutService.getWeekActivity()
      ]);

      if (summary) setStats(summary);
      if (weekActivity) setActiveDays(weekActivity);

    } catch (error) {
      console.error("Erro ao carregar:", error);
    } finally {
      setIsLoading(false);
    }
  }

  // Lógica Visual da Semana (Agora usa dados REAIS do banco)
  const todayIndex = new Date().getDay(); 
  const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];
  
  const weekProgress = weekDays.map((dayLetter, index) => {
    // Verifica se esse índice (0-6) está na lista de dias treinados que veio do banco
    const isDone = activeDays.includes(index);
    const isToday = index === todayIndex;

    let status = "future"; // Padrão: cinza
    
    if (isDone) status = "done";
    if (isToday) status = "today"; // Destaque extra para hoje (que acabou de terminar)
    
    // Se o dia já passou e não treinou
    if (index < todayIndex && !isDone) status = "missed";

    return { day: dayLetter, status };
  });

  const handleShare = async () => {
    const text = `Trainex: ${stats.streak} semanas seguidas!  Treino de hoje: ${stats.calories}kcal em ${stats.duration}.`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Workout Streak',
          text: text,
          url: window.location.href,
        })
      } catch (error) { console.log('Compartilhamento cancelado') }
    } else {
      alert("Tire um print!\n\n" + text)
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-lime-600" size={40} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      <main className="flex-grow flex flex-col items-center justify-center p-6 w-full max-w-md mx-auto">
        
        {/* HEADER */}
        <div className="text-center mb-8">
            <h1 className="text-3xl font-black text-slate-900 mb-1 tracking-tight">
              TREINO CONCLUÍDO!
            </h1>
            <p className="text-slate-500 font-medium">Mais um dia pra conta.</p>
        </div>

        {/* STREAK CARD */}
        <div className="w-full bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-6 shadow-xl shadow-orange-500/30 text-white mb-6 relative overflow-hidden">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/10 to-transparent"></div>

            <div className="flex items-center justify-between relative z-10">
                <div>
                    <p className="text-orange-100 font-bold text-sm uppercase tracking-wider mb-1">Sequência Atual</p>
                    <div className="flex items-baseline gap-2">
                        <span className="text-5xl font-black">{stats.streak}</span>
                        <span className="text-lg font-medium text-orange-100">Semanas</span>
                    </div>
                </div>
                <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">
                    <Flame size={36} className="text-white fill-white animate-pulse" />
                    <Zap size={16} className="text-yellow-300 fill-yellow-300 absolute -top-2 -right-2 animate-bounce" />
                </div>
            </div>
            
            <p className="mt-4 text-sm text-orange-100/90 font-medium border-t border-white/10 pt-3">
               🔥 Você está pegando fogo! Mantenha o ritmo.
            </p>
        </div>

        {/* ESTATÍSTICAS E CALENDÁRIO */}
        <div className="w-full bg-white rounded-3xl p-6 shadow-lg border border-slate-100 relative overflow-hidden">
            
            {/* Calendário Semanal Real */}
            <div className="flex justify-between items-center mb-6 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                {weekProgress.map((item, index) => {
                    let bgClass = "bg-white border-slate-200 text-slate-300"
                    let content: any = item.day

                    if (item.status === "done") {
                        bgClass = "bg-lime-500 border-lime-500 text-white"
                    } else if (item.status === "today") {
                        bgClass = "bg-lime-600 border-lime-600 text-white ring-2 ring-lime-200 ring-offset-1 scale-110"
                        content = <Check size={12} strokeWidth={4} />
                    } else if (item.status === "missed") {
                        bgClass = "bg-red-50 border-red-100 text-red-300" // Diferencia dias perdidos
                    }

                    return (
                        <div key={index} className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold transition-all ${bgClass}`}>
                            {content}
                        </div>
                    )
                })}
            </div>

            {/* Grid de Dados */}
            <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Clock size={16} /> <span className="text-xs font-bold uppercase">Tempo</span>
                    </div>
                    <span className="text-xl font-black text-slate-800">{stats.duration}</span>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col gap-1">
                    <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <Dumbbell size={16} /> <span className="text-xs font-bold uppercase">Volume</span>
                    </div>
                    <span className="text-xl font-black text-slate-800">{stats.tonnage}</span>
                </div>
            </div>

            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100 flex items-center justify-between mb-6">
                 <div className="flex items-center gap-3">
                    <div className="p-2 bg-orange-100 rounded-full text-orange-500">
                        <Flame size={20} fill="currentColor" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xs font-bold text-orange-400 uppercase">Calorias (Est.)</span>
                        <span className="text-lg font-black text-slate-800">{stats.calories}</span>
                    </div>
                 </div>
            </div>

            <Button 
                onClick={handleShare}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold h-14 rounded-2xl shadow-lg flex items-center justify-center gap-2 text-base transition-transform active:scale-95"
            >
                <Share2 size={20} strokeWidth={2.5} /> Compartilhar Conquista
            </Button>

        </div>

      </main>

      <footer className="p-6 bg-white border-t border-slate-100 z-30 pb-8">
        <div className="max-w-md mx-auto">
            <Button 
                variant="ghost"
                onClick={() => navigate("/")}
                className="w-full text-slate-500 hover:text-slate-900 font-bold h-12 rounded-xl"
            >
                <Home size={18} className="mr-2" /> Voltar ao Início
            </Button>
        </div>
      </footer>
    </div>
  )
}