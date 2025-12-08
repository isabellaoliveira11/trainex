import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import { ChevronLeft, Check } from "lucide-react"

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

const EXERCISES: Exercise[] = [
  { id: 1, name: "Supino Reto", muscleGroup: "Peito" },
  { id: 2, name: "Crucifixo", muscleGroup: "Peito" },
  { id: 3, name: "Puxada Frontal", muscleGroup: "Costas" },
  { id: 4, name: "Remada Curvada", muscleGroup: "Costas" },
  { id: 5, name: "Agachamento Livre", muscleGroup: "Pernas" },
  { id: 6, name: "Cadeira Extensora", muscleGroup: "Pernas" },
  { id: 7, name: "Glúteo no Cabo", muscleGroup: "Glúteos" },
  { id: 8, name: "Elevação Pélvica", muscleGroup: "Glúteos" },
  { id: 9, name: "Rosca Direta", muscleGroup: "Bíceps" },
  { id: 10, name: "Tríceps Testa", muscleGroup: "Tríceps" },
]

export function SelectExercises() {
  const { id } = useParams() 
  const navigate = useNavigate()
  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null)
  const [selectedExercises, setSelectedExercises] = useState<number[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const found = stored.find((p: WorkoutPlan) => String(p.id) === id)
    setPlan(found || null)

    if (found && found.workouts.length > 0) {
      const lastWorkout = found.workouts[found.workouts.length - 1]
      setSelectedWorkout(lastWorkout)
      setSelectedExercises(lastWorkout.exerciseList?.map((e: Exercise) => e.id) || [])
    }
  }, [id])

  const toggleExercise = (exerciseId: number) => {
    setSelectedExercises((prev) =>
      prev.includes(exerciseId)
        ? prev.filter((id) => id !== exerciseId)
        : [...prev, exerciseId]
    )
  }

  const handleSave = () => {
    if (!plan || !selectedWorkout) return

    const updatedExercises = EXERCISES.filter((e) =>
      selectedExercises.includes(e.id)
    )

    const updatedWorkout = {
      ...selectedWorkout,
      exercises: updatedExercises.length,
      exerciseList: updatedExercises,
    }

    const updatedWorkouts = plan.workouts.map((w) =>
      w.id === selectedWorkout.id ? updatedWorkout : w
    )

    const updatedPlan = { ...plan, workouts: updatedWorkouts }

    const allPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const newList = allPlans.map((p: WorkoutPlan) =>
      p.id === plan.id ? updatedPlan : p
    )
    localStorage.setItem("workoutPlans", JSON.stringify(newList))

    navigate(`/workout/${plan.id}`)
  }

  if (!plan || !selectedWorkout) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-600">
        <p>Plano ou treino não encontrado.</p>
        <Button
          variant="outline"
          onClick={() => navigate("/workout")}
          className="mt-4"
        >
          Voltar
        </Button>
      </div>
    )
  }

  const grouped = EXERCISES.reduce((acc: Record<string, Exercise[]>, ex: Exercise) => {
    if (!acc[ex.muscleGroup]) acc[ex.muscleGroup] = []
    acc[ex.muscleGroup].push(ex)
    return acc
  }, {})

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <button
          onClick={() => navigate(-1)}
          className="text-slate-600 hover:text-lime-600 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-slate-900">
          {selectedWorkout.name}
        </h1>
        <div className="w-6" />
      </header>

      {/* Lista de exercícios */}
      <main className="flex-grow p-6 pb-28">
        {Object.keys(grouped).map((group: string) => (
          <div key={group} className="mb-6">
            <h3 className="text-md font-bold text-lime-700 mb-2">{group}</h3>
            <div className="space-y-2">
              {grouped[group].map((ex: Exercise) => (
                <Card
                  key={ex.id}
                  onClick={() => toggleExercise(ex.id)}
                  className={`flex items-center justify-between p-3 border cursor-pointer transition ${
                    selectedExercises.includes(ex.id)
                      ? "border-lime-500 bg-lime-50"
                      : "border-slate-200 hover:border-lime-300"
                  }`}
                >
                  <span className="text-slate-800 font-medium">{ex.name}</span>
                  {selectedExercises.includes(ex.id) && (
                    <Check size={18} className="text-lime-600" />
                  )}
                </Card>
              ))}
            </div>
          </div>
        ))}

        <Button
          onClick={handleSave}
          disabled={selectedExercises.length === 0}
          className="mt-6 w-full bg-lime-600 hover:bg-lime-500 text-white rounded-xl font-semibold"
        >
          Salvar Exercícios
        </Button>
      </main>
    </div>
  )
}
