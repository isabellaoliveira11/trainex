import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../components/ui/button"
import { Card } from "../../components/ui/card"
import { ChevronLeft, Dumbbell, PlayCircle } from "lucide-react"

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

export function WorkoutDetail() {
  const { id, workoutId } = useParams()
  const navigate = useNavigate()
  const [workout, setWorkout] = useState<Workout | null>(null)
  const [planName, setPlanName] = useState("")

  useEffect(() => {
    const storedPlans: WorkoutPlan[] = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const plan = storedPlans.find((p) => String(p.id) === id)

    if (!plan) return
    setPlanName(plan.name)

    const foundWorkout = plan.workouts.find((w) => String(w.id) === workoutId)
    if (foundWorkout) {
      setWorkout(foundWorkout)
    }
  }, [id, workoutId])

  if (!workout) {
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
        <button
          onClick={() => navigate(`/workout/${id}`)}
          className="text-slate-600 hover:text-lime-600 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="text-center">
          <h1 className="text-lg font-semibold text-slate-900">{workout.name}</h1>
          <p className="text-xs text-slate-500">{planName}</p>
        </div>
        <div className="w-6" />
      </header>

      <main className="flex-grow p-6 pb-28">
        {/* Resumo */}
        <div className="mb-6">
          <p className="text-sm text-slate-600">
            Total de exercícios:{" "}
            <span className="font-semibold text-lime-700">{workout.exercises}</span>
          </p>
        </div>

        {/* Lista de exercícios */}
        {workout.exerciseList && workout.exerciseList.length > 0 ? (
          <div className="space-y-3">
            {workout.exerciseList.map((ex) => (
              <Card
                key={ex.id}
                className="flex items-center justify-between p-4 border border-slate-200 bg-white shadow-sm hover:border-lime-300 transition"
              >
                <div>
                  <p className="font-semibold text-slate-900">{ex.name}</p>
                  <p className="text-xs text-slate-500">{ex.muscleGroup}</p>
                </div>
                <Dumbbell size={18} className="text-lime-600" />
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-slate-500 text-sm">
            Nenhum exercício foi adicionado a este treino ainda.
          </p>
        )}

        {/* Botão principal */}
        <Button
          onClick={() => alert("💪 Em breve: modo treino com sets e tempo!")}
          disabled={!workout.exerciseList || workout.exerciseList.length === 0}
          className="w-full flex items-center justify-center gap-2 bg-lime-600 hover:bg-lime-500 text-white font-semibold rounded-xl mt-8"
        >
          <PlayCircle size={20} />
          Começar treino
        </Button>
      </main>
    </div>
  )
}
