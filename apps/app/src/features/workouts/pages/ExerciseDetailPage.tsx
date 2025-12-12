import { useParams, useNavigate, useSearchParams } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../../components/ui/button"
import { ChevronLeft, Plus, Clock, ArrowRight, Dumbbell, Trash2, Loader2 } from "lucide-react"
import { workoutService } from "../services/workoutService"
import { supabase } from "../../../lib/supabaseClient"

interface SetLogLocal {
  id: string
  weight: number
  reps: number
  timestamp: string
}

export function ExerciseDetail() {
  const { id, workoutId, exerciseId } = useParams()
  const [searchParams] = useSearchParams()
  const sessionId = searchParams.get("sessionId")
  const navigate = useNavigate()

  // Inputs
  const [weight, setWeight] = useState<string>("")
  const [reps, setReps] = useState<string>("")
  
  // Estado
  const [series, setSeries] = useState<SetLogLocal[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [timer, setTimer] = useState<number | null>(null)
  
  // Navegação e Info
  const [exerciseInfo, setExerciseInfo] = useState<{ name: string; muscle: string, gif: string | null } | null>(null)
  const [progress, setProgress] = useState({ current: 1, total: 1 })
  const [nextExerciseId, setNextExerciseId] = useState<string | null>(null)

  useEffect(() => {
    if (workoutId && exerciseId) {
      loadData();
    }
  }, [workoutId, exerciseId])

  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // 1. Carregar Detalhes do Exercício Atual (Nome, GIF)
      const { data: exData } = await supabase
        .from("exercises")
        .select("name, gif_url, muscle_groups(name)")
        .eq("id", exerciseId)
        .single();
      
      if (exData) {
        setExerciseInfo({
          name: exData.name,
          gif: exData.gif_url,
          muscle: (exData.muscle_groups as any)?.name || "Geral"
        });
      }

      // 2. Calcular Progresso e Próximo Exercício
      const allExercises = await workoutService.getWorkoutSessionDetails(workoutId!);
      const currentIndex = allExercises.findIndex(ex => ex.id === exerciseId);
      
      if (currentIndex !== -1) {
        setProgress({ current: currentIndex + 1, total: allExercises.length });
        
        if (currentIndex + 1 < allExercises.length) {
          setNextExerciseId(allExercises[currentIndex + 1].id);
        } else {
          setNextExerciseId(null); 
        }
      }

      // 3. Carregar Séries já feitas
      if (sessionId) {
        await loadHistory();
      }

    } catch (error) {
      console.error("Erro ao carregar:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const loadHistory = async () => {
    if (!sessionId || !exerciseId) return;
    const logs = await workoutService.getSessionSets(sessionId, exerciseId);
    
    const formatted = logs.map(log => ({
      id: log.id,
      weight: log.weight_kg,
      reps: log.reps,
      timestamp: new Date(log.created_at).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
    }));
    setSeries(formatted);
  }

  const handleAddSerie = async () => {
    if (!weight || !reps) return alert("Preencha peso e repetições!");
    if (!sessionId) return alert("Erro: Sessão não iniciada. Volte e inicie o treino.");

    try {
      await workoutService.logSet(sessionId, exerciseId!, Number(weight), Number(reps));
      await loadHistory();
      startRestTimer();
    } catch (error) {
      console.error("Erro ao salvar série:", error);
      alert("Erro ao salvar.");
    }
  }

  const handleDeleteSerie = async (logId: string) => {
    if (!confirm("Apagar esta série?")) return;
    try {
      await workoutService.deleteSet(logId);
      await loadHistory();
    } catch (error) {
      console.error("Erro ao deletar:", error);
    }
  }

  const startRestTimer = (duration: number = 60) => {
    setTimer(duration)
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (!prev || prev <= 1) {
          clearInterval(interval)
          return null
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleNext = () => {
    if (nextExerciseId) {
      navigate(`/workout/${id}/workout/${workoutId}/exercise/${nextExerciseId}?sessionId=${sessionId}`);
    } else {
      navigate("/workout/finished");
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-500 gap-2">
         <Loader2 className="animate-spin text-lime-600" size={32} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-4 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200">
        <button
          onClick={() => navigate(`/workout/${id}/workout/${workoutId}`)}
          className="text-slate-600 hover:text-lime-600 p-2 -ml-2 rounded-full hover:bg-slate-100 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-col items-center">
             <h1 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
               Exercício {progress.current} / {progress.total}
             </h1>
             <div className="h-1 bg-slate-200 rounded-full mt-1 w-20 overflow-hidden">
                <div 
                   className="h-full bg-lime-500 transition-all duration-500 ease-out" 
                   style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
             </div>
        </div>
        <div className="w-8" />
      </header>

      <main className="flex-grow p-4 pb-4 max-w-lg mx-auto w-full">
        {/* GIF / Imagem */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
            <div className="w-full h-48 bg-white relative flex items-center justify-center p-2">
                {exerciseInfo?.gif ? (
                    <img
                        src={exerciseInfo.gif}
                        alt={exerciseInfo.name}
                        className="h-full object-contain"
                        onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            ((e.target as HTMLImageElement).nextSibling as HTMLElement).style.display = 'flex';
                        }}
                    />
                ) : null}
                
                <div className={`absolute inset-0 flex flex-col items-center justify-center text-slate-300 ${exerciseInfo?.gif ? 'hidden' : 'flex'}`}>
                    <Dumbbell size={40} className="mb-2 opacity-50" />
                    <span className="text-xs font-medium">Sem imagem</span>
                </div>
            </div>
            
            <div className="px-4 py-3 border-t border-slate-100 text-center bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-800 leading-tight">
                    {exerciseInfo?.name || "..."}
                </h2>
                <p className="text-xs text-lime-700 font-bold uppercase mt-1">
                    {exerciseInfo?.muscle}
                </p>
            </div>
        </div>

        {/* INPUTS E TIMER */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6">
            <div className="flex items-end gap-3 mb-4">
                <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Carga (kg)</label>
                    <input
                    type="number"
                    placeholder="0"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl text-center text-xl font-bold text-slate-800 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-all"
                    />
                </div>

                <div className="pb-1 w-16 flex justify-center">
                    {timer ? (
                        <div className="flex flex-col items-center animate-pulse">
                            <span className="text-xl font-black text-lime-600 font-mono leading-none">{timer}</span>
                            <span className="text-[9px] text-lime-600 font-bold uppercase">seg</span>
                        </div>
                    ) : (
                        <Clock className="text-slate-300" size={20} />
                    )}
                </div>

                <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Repetições</label>
                    <input
                    type="number"
                    placeholder="0"
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl text-center text-xl font-bold text-slate-800 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-all"
                    />
                </div>
            </div>

            <Button
                onClick={handleAddSerie}
                disabled={!sessionId}
                className="w-full h-11 bg-lime-600 hover:bg-lime-500 text-white font-semibold text-sm rounded-xl shadow-md shadow-lime-600/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
                <Plus size={18} strokeWidth={2.5} /> Adicionar série
            </Button>
        </div>

        {/* Histórico Real */}
        {series.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase ml-1">Executado Hoje</h3>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              {series.map((s, i) => (
                <div
                  key={s.id}
                  className="flex justify-between items-center px-4 py-3 border-b border-slate-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                     <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs">
                        {series.length - i}
                     </span>
                     <div className="flex items-baseline gap-1">
                        <span className="font-bold text-slate-800 text-lg">{s.weight}</span>
                        <span className="text-xs text-slate-400">kg</span>
                     </div>
                     <span className="text-slate-300 text-xs">×</span>
                     <div className="flex items-baseline gap-1">
                        <span className="font-bold text-slate-800 text-lg">{s.reps}</span>
                        <span className="text-xs text-slate-400">reps</span>
                     </div>
                  </div>
                  
                  <button 
                    onClick={() => handleDeleteSerie(s.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8">
             <Button
              onClick={handleNext}
              variant="outline"
              className="w-full h-12 border-2 border-slate-200 hover:border-slate-800 hover:bg-slate-800 hover:text-white text-slate-600 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {nextExerciseId ? "PRÓXIMO EXERCÍCIO" : "FINALIZAR TREINO"} <ArrowRight size={18} />
            </Button>
        </div>
      </main>
    </div>
  )
}