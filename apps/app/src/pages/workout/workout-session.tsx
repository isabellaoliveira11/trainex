import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"
import { Button } from "../../components/ui/button"
import { Card } from "../../components/ui/card"
import {
  ChevronLeft,
  PlayCircle,
  PauseCircle,
  Youtube,
  Dumbbell,
  Clock,
  Check
} from "lucide-react"

interface Exercise {
  id: number
  name: string
  muscleGroup: string
  videoUrl?: string
  gif?: string
}

interface Workout {
  id: number
  name: string
  exercises: number
  exerciseList?: Exercise[]
}

interface WorkoutPlan {
  id: number
  name: string
  createdAt: string
  workouts: Workout[]
}

// === LISTA MESTRA (Para garantir os GIFs nesta tela também) ===
const EXERCISES_MASTER: Exercise[] = [
  // ... (Mantenha sua lista de exercícios igual a dos outros arquivos) ...
  // --- PEITORAL ---
  { id: 101, name: "Supino Reto com Barra", muscleGroup: "Peitoral", gif: "/Peitoral/supino-reto-barra.gif" },
  { id: 102, name: "Supino Inclinado Halteres", muscleGroup: "Peitoral", gif: "/Peitoral/supino-inclinado-halteres.gif" },
  // ... (Cole aqui o restante da lista se precisar, ou importe de um arquivo comum) ...
  // Para o código não ficar gigante aqui, vou assumir que você tem a lista completa igual ao arquivo anterior
  // Se não tiver, copie a const EXERCISES_MASTER do arquivo ExerciseDetail.tsx para cá.
]

export function WorkoutSession() {
  const { id, workoutId } = useParams()
  const navigate = useNavigate()

  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [history, setHistory] = useState<Record<string, any[]>>({})
  const [isStarted, setIsStarted] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [intervalId, setIntervalId] = useState<number | null>(null)

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const found = all.find((p: WorkoutPlan) => String(p.id) === id)
    setPlan(found || null)

    const savedHistory = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    setHistory(savedHistory)
  }, [id])

  // Limpeza do timer ao sair da página
  useEffect(() => {
    return () => {
      if (intervalId) clearInterval(intervalId)
    }
  }, [intervalId])

  const workout = useMemo(() => {
    if (!plan) return null
    return plan.workouts.find((w) => String(w.id) === String(workoutId)) || null
  }, [plan, workoutId])

  const handleToggleWorkout = () => {
    if (isStarted) {
      // --- CORREÇÃO AQUI ---
      // Antes estava apenas um alert. Agora paramos o timer e navegamos.
      if (intervalId) clearInterval(intervalId)
      setIntervalId(null)
      
      // Redireciona para a tela de vitória
      navigate("/workout/finished") 
      return
    }

    setIsStarted(true)
    const timer = window.setInterval(() => setElapsed((prev) => prev + 1), 1000)
    setIntervalId(timer)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

  if (!plan || !workout) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-600">
        <p>Treino não encontrado.</p>
        <Button variant="outline" onClick={() => navigate(`/workout/${id}`)} className="mt-4">
          Voltar
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/workout/${id}`)}
            className="text-slate-600 hover:text-lime-600 transition"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-slate-900 truncate max-w-[150px]">{workout.name}</h1>
        </div>

        <Button
          onClick={handleToggleWorkout}
          className={`flex items-center gap-2 text-white font-bold rounded-xl px-4 py-2 transition-all shadow-md active:scale-95 text-sm ${
            isStarted ? "bg-red-500 hover:bg-red-600 shadow-red-500/20" : "bg-lime-600 hover:bg-lime-500 shadow-lime-600/20"
          }`}
        >
          {isStarted ? (
            <>
              <PauseCircle size={18} /> Finalizar
            </>
          ) : (
            <>
              <PlayCircle size={18} /> Iniciar
            </>
          )}
        </Button>
      </header>

      {/* Cronômetro */}
      {isStarted && (
        <div className="flex items-center justify-center gap-2 py-3 bg-lime-50 border-b border-lime-100">
          <div className="animate-pulse bg-lime-500 rounded-full w-2 h-2"></div>
          <p className="font-mono font-bold text-lime-800 text-lg tracking-widest">{formatTime(elapsed)}</p>
        </div>
      )}

      {/* Lista de exercícios */}
      <main className="flex-grow p-4 pb-24 space-y-4 max-w-3xl mx-auto w-full">
        {workout.exerciseList?.length ? (
          workout.exerciseList.map((ex) => {
            const key = `${id}-${workoutId}-${ex.id}`
            const lastSet = history[key]?.[0]
            
            // Busca o GIF na lista mestra (garante que tenha o GIF mesmo se o localStorage for antigo)
            // Se você copiou a lista EXERCISES_MASTER lá em cima, isso vai funcionar.
            // Se não, ele vai tentar usar ex.gif (que pode estar vazio dependendo de quando salvou o treino)
            const masterExercise = EXERCISES_MASTER.find(e => e.id === ex.id)
            const gifSrc = masterExercise?.gif || ex.gif

            return (
              <Card
                key={ex.id}
                className={`flex items-center gap-4 p-3 border bg-white shadow-sm transition-all overflow-hidden ${
                  isStarted ? "hover:border-lime-400 hover:shadow-md" : "opacity-80"
                }`}
              >
                {/* GIF / Miniatura */}
                <div className="w-20 h-20 rounded-lg bg-slate-100 border border-slate-200 flex-shrink-0 overflow-hidden relative group">
                     {gifSrc ? (
                       <img 
                         src={gifSrc} 
                         alt={ex.name} 
                         className="w-full h-full object-cover mix-blend-multiply"
                         onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            ((e.target as HTMLImageElement).nextSibling as HTMLElement).style.display = 'flex';
                         }}
                       />
                     ) : null}
                     
                     {/* Ícone de Fallback */}
                     <div className={`absolute inset-0 flex items-center justify-center text-slate-300 ${gifSrc ? 'hidden' : 'flex'}`}>
                        <Dumbbell size={24} />
                     </div>

                     {/* Botão Play Visual */}
                     {isStarted && (
                        <div className="absolute inset-0 bg-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <PlayCircle className="text-white drop-shadow-md" size={24} />
                        </div>
                     )}
                </div>

                <div className="flex-grow min-w-0">
                  <p className="font-bold text-slate-800 text-sm sm:text-base truncate">{ex.name}</p>
                  <p className="text-xs font-medium text-lime-700 uppercase tracking-wide mb-1">{ex.muscleGroup}</p>
                  
                  {lastSet ? (
                    <div className="inline-flex items-center gap-1 bg-slate-100 px-2 py-1 rounded text-xs text-slate-600">
                      <Clock size={10} />
                      <span>Último: {lastSet.weight}kg × {lastSet.reps}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-400">Nunca realizado</p>
                  )}
                </div>

                <div className="flex flex-col gap-2 pl-2 border-l border-slate-100">
                  {ex.videoUrl && (
                    <a
                      href={ex.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition"
                    >
                      <Youtube size={20} />
                    </a>
                  )}

                  <button
                    disabled={!isStarted}
                    onClick={() =>
                      navigate(`/workout/${id}/workout/${workoutId}/exercise/${ex.id}`)
                    }
                    className={`p-2 rounded-full transition ${
                      isStarted
                        ? "text-white bg-lime-600 hover:bg-lime-500 shadow-sm"
                        : "text-slate-300 bg-slate-100 cursor-not-allowed"
                    }`}
                  >
                    <Dumbbell size={20} />
                  </button>
                </div>
              </Card>
            )
          })
        ) : (
          <div className="text-center py-10 text-slate-500">
             <Dumbbell className="mx-auto mb-2 opacity-20" size={48} />
             <p>Nenhum exercício neste treino.</p>
          </div>
        )}
      </main>
    </div>
  )
}