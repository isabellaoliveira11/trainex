import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import { ChevronLeft, PlayCircle, PauseCircle, Dumbbell, Loader2 } from "lucide-react"
import { workoutService } from "../services/workoutService"
import { supabase } from "../../../lib/supabaseClient"

interface SessionExercise {
  id: string
  name: string
  muscleGroup: string
  gif: string | null
  targetSets: number
  targetReps: string
}

export function WorkoutSession() {
  const { id, workoutId } = useParams() 
  const navigate = useNavigate()

  const [exercises, setExercises] = useState<SessionExercise[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [workoutName, setWorkoutName] = useState("")
  
  // Estado da Sessão
  const [isStarted, setIsStarted] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [intervalId, setIntervalId] = useState<number | null>(null)

  useEffect(() => {
    if (workoutId) {
      loadData();
    }
    // Limpa o timer ao sair da tela (desmontar componente)
    return () => {
      if (intervalId) clearInterval(intervalId)
    }
  }, [workoutId])

  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // 1. Busca nome do treino
      const { data: wData } = await supabase.from("workouts").select("name").eq("id", workoutId).single();
      if (wData) setWorkoutName(wData.name);

      // 2. Busca exercícios configurados
      const data = await workoutService.getWorkoutSessionDetails(workoutId!);
      setExercises(data);

      // 3. RECUPERAÇÃO DE SESSÃO (Correção do Bug de resetar o timer)
      // Pergunta se já existe um treino aberto (sem data de fim)
      const activeSession = await workoutService.getActiveSession(workoutId!);
      
      if (activeSession) {
        console.log("Sessão recuperada:", activeSession);
        setSessionId(activeSession.id);
        setIsStarted(true);
        
        // Calcula o tempo real que passou desde o início até agora
        const startTime = new Date(activeSession.started_at).getTime();
        const now = new Date().getTime();
        const secondsPassed = Math.floor((now - startTime) / 1000);
        
        setElapsed(secondsPassed);
        startTimer(secondsPassed); // Continua o timer de onde parou
      }

    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setIsLoading(false);
    }
  }

  // Função auxiliar para iniciar o timer visual
  const startTimer = (initialSeconds: number) => {
    if (intervalId) clearInterval(intervalId);
    
    // Define o marco zero baseado no tempo atual menos o que já passou
    const startTime = Date.now() - (initialSeconds * 1000);
    
    const id = window.setInterval(() => {
      // Calcula a diferença para evitar atrasos (drift) do navegador
      setElapsed(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    
    setIntervalId(id);
  }

  const handleToggleSession = async () => {
    if (isStarted) {
      // --- FINALIZAR TREINO ---
      if (intervalId) clearInterval(intervalId);
      
      try {
        if (sessionId) {
          await workoutService.finishSession(sessionId);
        }
        navigate("/workout/finished"); 
      } catch (error) {
        alert("Erro ao finalizar treino.");
      }
      return;
    }

    // --- INICIAR TREINO ---
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const session = await workoutService.startSession(workoutId!, user.id);
      setSessionId(session.id);
      setIsStarted(true);
      
      // Inicia do zero
      startTimer(0);
      
    } catch (error) {
      console.error("Erro ao iniciar:", error);
      alert("Não foi possível iniciar o treino.");
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-500 gap-2">
        <Loader2 className="animate-spin text-lime-600" size={32} />
        <p>Preparando a academia...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      {/* Cabeçalho */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <button onClick={() => navigate(`/workout/${id}`)} className="text-slate-600 hover:text-lime-600 transition">
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-slate-900 truncate max-w-[150px]">{workoutName}</h1>
        </div>

        <Button
          onClick={handleToggleSession}
          className={`font-bold rounded-xl px-4 py-2 text-sm text-white transition-all ${
            isStarted ? "bg-red-500 hover:bg-red-600" : "bg-lime-600 hover:bg-lime-500"
          }`}
        >
          {isStarted ? (
            <><PauseCircle size={18} className="mr-1"/> Finalizar</>
          ) : (
            <><PlayCircle size={18} className="mr-1"/> Iniciar</>
          )}
        </Button>
      </header>

      {/* Cronômetro */}
      {isStarted && (
        <div className="flex items-center justify-center gap-2 py-3 bg-lime-50 border-b border-lime-100 sticky top-[60px] z-10">
          <div className="animate-pulse bg-lime-500 rounded-full w-2 h-2"></div>
          <p className="font-mono font-bold text-lime-800 text-lg tracking-widest">{formatTime(elapsed)}</p>
        </div>
      )}

      {/* Lista de exercícios */}
      <main className="flex-grow p-4 pb-24 space-y-4 max-w-3xl mx-auto w-full">
        {exercises.length > 0 ? (
          exercises.map((ex) => (
            <Card
              key={ex.id}
              className={`flex items-center gap-4 p-3 border bg-white shadow-sm transition-all overflow-hidden ${
                isStarted ? "hover:border-lime-400 hover:shadow-md" : "opacity-70 grayscale"
              }`}
            >
              {/* GIF / Miniatura */}
              <div className="w-16 h-16 rounded bg-slate-100 flex-shrink-0 overflow-hidden relative group">
                {ex.gif ? (
                  <img 
                    src={ex.gif} 
                    alt={ex.name} 
                    className="w-full h-full object-cover mix-blend-multiply"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.opacity = '0';
                    }}
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-300">
                    <Dumbbell size={24} />
                  </div>
                )}
                
                {/* Bloqueio visual se não tiver iniciado */}
                {!isStarted && (
                  <div className="absolute inset-0 bg-slate-100/50 flex items-center justify-center">
                    <PlayCircle className="text-slate-400" size={20} />
                  </div>
                )}
              </div>

              <div className="flex-grow min-w-0">
                <p className="font-bold text-slate-800 text-sm truncate">{ex.name}</p>
                <p className="text-xs font-medium text-lime-700 uppercase tracking-wide mb-1">
                  {ex.muscleGroup}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="bg-slate-100 px-2 py-1 rounded">
                    Meta: {ex.targetSets}x {ex.targetReps}
                  </span>
                </div>
              </div>

              <div className="pl-2 border-l border-slate-100">
                <button
                  disabled={!isStarted}
                  onClick={() => {
                    // Passa o sessionId na URL para a próxima tela saber onde salvar
                    navigate(`/workout/${id}/workout/${workoutId}/exercise/${ex.id}?sessionId=${sessionId}`)
                  }}
                  className={`p-3 rounded-full transition ${
                    isStarted
                      ? "text-white bg-lime-600 hover:bg-lime-500 shadow-sm shadow-lime-200"
                      : "text-slate-300 bg-slate-100 cursor-not-allowed"
                  }`}
                >
                  <Dumbbell size={20} />
                </button>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-10 text-slate-500">
             <Dumbbell className="mx-auto mb-2 opacity-20" size={48} />
             <p>Nenhum exercício neste treino.</p>
             <Button variant="link" onClick={() => navigate(`/workout/${id}/workout/${workoutId}/select`)}>
               Adicionar Exercícios
             </Button>
          </div>
        )}
      </main>
    </div>
  )
}