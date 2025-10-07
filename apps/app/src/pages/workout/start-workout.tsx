import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useMemo, useState } from "react"
import { Button } from "../../components/ui/button"
import { Card } from "../../components/ui/card"
import { ChevronLeft, CheckCircle, Timer, RotateCcw } from "lucide-react"

interface Exercise {
  id: number
  name: string
  muscleGroup: string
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

interface SerieProgress {
  exerciseId: number
  weight: number
  reps: number
  completed: boolean
}

export function StartWorkout() {
  const { id, workoutId } = useParams()
  const navigate = useNavigate()

  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [series, setSeries] = useState<SerieProgress[]>([])
  const [timer, setTimer] = useState<number | null>(null)
  const [intervalId, setIntervalId] = useState<number | null>(null)

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const found = all.find((p: WorkoutPlan) => String(p.id) === id)
    setPlan(found || null)
  }, [id])

  const workout = useMemo(() => {
    if (!plan) return null
    return plan.workouts.find((w) => String(w.id) === String(workoutId)) || null
  }, [plan, workoutId])

  const handleSerieChange = (exerciseId: number, field: "weight" | "reps", value: number) => {
    setSeries((prev) => {
      const updated = [...prev]
      const index = updated.findIndex((s) => s.exerciseId === exerciseId)
      if (index === -1) {
        updated.push({
          exerciseId,
          weight: field === "weight" ? value : 0,
          reps: field === "reps" ? value : 0,
          completed: false,
        })
      } else {
        updated[index][field] = value
      }
      return updated
    })
  }

  const handleCompleteSerie = (exerciseId: number) => {
    setSeries((prev) =>
      prev.map((s) =>
        s.exerciseId === exerciseId ? { ...s, completed: true } : s
      )
    )
    startRestTimer()
  }

  const startRestTimer = (duration: number = 60) => {
    if (intervalId) clearInterval(intervalId)
    setTimer(duration)

    const newInterval = window.setInterval(() => {
      setTimer((prev) => {
        if (prev && prev > 1) return prev - 1
        clearInterval(newInterval)
        return null
      })
    }, 1000)

    setIntervalId(newInterval)
  }

  const handleFinishWorkout = () => {
    localStorage.setItem("lastWorkoutProgress", JSON.stringify(series))
    alert("✅ Treino finalizado com sucesso!")
    navigate(`/workout/${id}`)
  }

  if (!plan || !workout) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-600">
        <p>Treino não encontrado.</p>
        <Button
          variant="outline"
          onClick={() => navigate(`/workout/${id}`)}
          className="mt-4"
        >
          Voltar
        </Button>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <button
          onClick={() => navigate(`/workout/${id}/workout/${workoutId}`)}
          className="text-slate-600 hover:text-lime-600 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-slate-900">{workout.name}</h1>
        <div className="w-6" />
      </header>

      {/* Conteúdo */}
      <main className="flex-grow p-6 pb-28 space-y-6">
        {workout.exerciseList?.map((ex) => {
          const serie = series.find((s) => s.exerciseId === ex.id)
          return (
            <Card
              key={ex.id}
              className={`p-4 border ${
                serie?.completed
                  ? "border-lime-400 bg-lime-50"
                  : "border-slate-200"
              } shadow-sm`}
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  {/* ✅ clique no nome abre a tela individual do exercício */}
                  <h3
                    className="font-semibold text-slate-900 hover:text-lime-600 cursor-pointer transition"
                    onClick={() =>
                      navigate(`/workout/${id}/workout/${workoutId}/exercise/${ex.id}`)
                    }
                  >
                    {ex.name}
                  </h3>
                  <p className="text-xs text-slate-500">{ex.muscleGroup}</p>
                </div>
                {serie?.completed && (
                  <CheckCircle className="text-lime-600" size={20} />
                )}
              </div>

              <div className="flex gap-3 mb-3">
                <input
                  type="number"
                  placeholder="Peso (kg)"
                  onChange={(e) =>
                    handleSerieChange(ex.id, "weight", Number(e.target.value))
                  }
                  className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-lime-500"
                />
                <input
                  type="number"
                  placeholder="Reps"
                  onChange={(e) =>
                    handleSerieChange(ex.id, "reps", Number(e.target.value))
                  }
                  className="flex-1 border border-slate-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-lime-500"
                />
              </div>

              <Button
                onClick={() => handleCompleteSerie(ex.id)}
                disabled={serie?.completed}
                className={`w-full ${
                  serie?.completed
                    ? "bg-gray-300"
                    : "bg-lime-600 hover:bg-lime-500"
                } text-white font-semibold`}
              >
                {serie?.completed ? "Concluído" : "Concluir série"}
              </Button>
            </Card>
          )
        })}

        {/* Timer */}
        {timer !== null && (
          <div className="flex flex-col items-center justify-center text-center mt-8">
            <Timer size={32} className="text-lime-600 mb-2" />
            <p className="text-lg font-bold text-slate-900">{timer}s</p>
            <p className="text-sm text-slate-500">Descanso entre séries</p>
            <Button
              onClick={() => startRestTimer(60)}
              variant="ghost"
              className="mt-3 text-sm text-lime-600 flex items-center gap-1"
            >
              <RotateCcw size={14} /> Reiniciar descanso
            </Button>
          </div>
        )}

        {/* Finalizar treino */}
        <Button
          onClick={handleFinishWorkout}
          className="w-full mt-10 bg-lime-700 hover:bg-lime-600 text-white font-semibold rounded-xl py-3"
        >
          Finalizar Treino
        </Button>
      </main>
    </div>
  )
}
