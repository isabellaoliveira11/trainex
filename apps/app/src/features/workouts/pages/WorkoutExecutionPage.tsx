import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import {
  ChevronLeft,
  PlayCircle,
  PauseCircle,
  Clock,
  Youtube,
  Dumbbell,
} from "lucide-react"

interface Exercise {
  id: number
  name: string
  muscleGroup: string
  videoUrl?: string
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

  const workout = useMemo(() => {
    if (!plan) return null
    return plan.workouts.find((w) => String(w.id) === String(workoutId)) || null
  }, [plan, workoutId])

  const handleToggleWorkout = () => {
    if (isStarted) {
      if (intervalId) clearInterval(intervalId)
      setIntervalId(null)
      alert(`✅ Treino finalizado! Duração: ${formatTime(elapsed)}`)
      setElapsed(0)
      setIsStarted(false)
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
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/workout/${id}`)}
            className="text-slate-600 hover:text-lime-600 transition"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-semibold text-slate-900">{workout.name}</h1>
        </div>

        {/* Botão de iniciar/finalizar no topo */}
        <Button
          onClick={handleToggleWorkout}
          className={`flex items-center gap-2 text-white font-semibold rounded-xl px-3 py-2 transition text-sm ${
            isStarted ? "bg-red-600 hover:bg-red-500" : "bg-lime-600 hover:bg-lime-500"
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
        <div className="flex items-center justify-center gap-2 mt-3">
          <Clock className="text-lime-600" size={20} />
          <p className="font-semibold text-slate-800">{formatTime(elapsed)}</p>
        </div>
      )}

      {/* Lista de exercícios */}
      <main className="flex-grow p-6 pb-24 space-y-4">
        {workout.exerciseList?.length ? (
          workout.exerciseList.map((ex) => {
            const key = `${id}-${workoutId}-${ex.id}`
            const lastSet = history[key]?.[0]

            return (
              <Card
                key={ex.id}
                className={`flex items-center justify-between p-4 border bg-white shadow-sm transition ${
                  isStarted ? "hover:border-lime-300" : "opacity-70"
                }`}
              >
                <div>
                  <p className="font-semibold text-slate-900">{ex.name}</p>
                  <p className="text-xs text-slate-500">{ex.muscleGroup}</p>
                  {lastSet && (
                    <p className="text-xs text-slate-400 mt-1">
                      Última: {lastSet.weight}kg × {lastSet.reps} rep
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  {ex.videoUrl && (
                    <a
                      href={ex.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${
                        isStarted ? "text-red-500 hover:text-red-600" : "text-gray-400"
                      } transition`}
                    >
                      <Youtube size={20} />
                    </a>
                  )}

                  <button
                    disabled={!isStarted}
                    onClick={() =>
                      navigate(`/workout/${id}/workout/${workoutId}/exercise/${ex.id}`)
                    }
                    className={`flex items-center gap-1 ${
                      isStarted
                        ? "text-lime-600 hover:text-lime-700"
                        : "text-gray-400 cursor-not-allowed"
                    } transition`}
                  >
                    <Dumbbell size={20} />
                  </button>
                </div>
              </Card>
            )
          })
        ) : (
          <p className="text-slate-500 text-sm">Nenhum exercício adicionado.</p>
        )}
      </main>
    </div>
  )
}
