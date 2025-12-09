import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../components/ui/button"
import { Card } from "../../components/ui/card"
import { ChevronLeft, PlusCircle, Dumbbell, Trash2, X, PlayCircle } from "lucide-react"

interface Exercise {
  id: number
  name: string
  muscleGroup: string
  completed?: boolean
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

export function PlanDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newWorkoutName, setNewWorkoutName] = useState("")
  const [history, setHistory] = useState<Record<string, any[]>>({})

  useEffect(() => {
    const storedPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const found = storedPlans.find((p: WorkoutPlan) => String(p.id) === id)
    setPlan(found || null)

    const storedHistory = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    setHistory(storedHistory)
  }, [id])

  const handleAddWorkout = () => {
    if (!plan || !newWorkoutName.trim()) return

    const newWorkout: Workout = {
      id: Date.now(),
      name: newWorkoutName.trim(),
      exercises: 0,
      exerciseList: [],
    }

    const updatedPlan = { ...plan, workouts: [...plan.workouts, newWorkout] }

    const allPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const updatedList = allPlans.map((p: WorkoutPlan) =>
      p.id === plan.id ? updatedPlan : p
    )

    localStorage.setItem("workoutPlans", JSON.stringify(updatedList))
    setPlan(updatedPlan)
    setNewWorkoutName("")
    setIsModalOpen(false)
  }

  const handleDeleteWorkout = (workoutId: number) => {
    if (!plan) return
    const updatedWorkouts = plan.workouts.filter((w) => w.id !== workoutId)
    const updatedPlan = { ...plan, workouts: updatedWorkouts }

    const allPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const updatedList = allPlans.map((p: WorkoutPlan) =>
      p.id === plan.id ? updatedPlan : p
    )

    localStorage.setItem("workoutPlans", JSON.stringify(updatedList))
    setPlan(updatedPlan)
  }

  const getCompletedExercises = (workout: Workout) => {
    if (!workout.exerciseList) return 0
    return workout.exerciseList.filter((ex) => {
      const key = `${id}-${workout.id}-${ex.id}`
      return history[key]?.length > 0
    }).length
  }

  if (!plan) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-600">
        <p>Plano não encontrado.</p>
        <Button variant="outline" onClick={() => navigate("/workout")} className="mt-4">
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
          onClick={() => navigate("/workout")}
          className="text-slate-600 hover:text-lime-600 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-slate-900">{plan.name}</h1>
        <div className="w-6" />
      </header>

      {/* Conteúdo */}
      <main className="flex-grow p-6 space-y-6 pb-28">
        <p className="text-sm text-slate-500">
          Criado em {new Date(plan.createdAt).toLocaleDateString("pt-BR")}
        </p>

        <h2 className="text-lg font-bold text-slate-800 mb-3">Treinos deste plano</h2>

        {plan.workouts.length === 0 ? (
          <p className="text-slate-500 text-sm">Nenhum treino adicionado ainda.</p>
        ) : (
          <div className="space-y-3">
            {plan.workouts.map((w) => {
              const completed = getCompletedExercises(w)
              return (
                <Card
                  key={w.id}
                  className="flex items-center justify-between p-4 border border-slate-200 bg-white shadow-sm hover:border-lime-300 transition"
                >
                  <div>
                    <p className="font-semibold text-slate-900">{w.name}</p>
                    <p className="text-xs text-slate-500">
                      {w.exercises} exercícios • {completed} concluídos
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* 🔹 Botão de abrir treino */}
                    <Button
                      size="sm"
                      onClick={() =>
                        w.exerciseList && w.exerciseList.length > 0
                          ? navigate(`/workout/${plan.id}/workout/${w.id}`)
                          : navigate(`/workout/${plan.id}/workout/${w.id}/select`) // CORREÇÃO APLICADA AQUI
                      }
                      className="bg-lime-600 hover:bg-lime-500 text-white flex items-center gap-1"
                    >
                      <PlayCircle size={16} />
                      {w.exercises > 0 ? "Abrir" : "Adicionar"}
                    </Button>

                    <Dumbbell size={18} className="text-lime-600" />

                    {/* Excluir treino */}
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteWorkout(w.id)
                      }}
                      className="text-red-500 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {/* Botão adicionar treino */}
        <Button
          onClick={() => setIsModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 bg-lime-600 hover:bg-lime-500 text-white font-semibold rounded-xl mt-4"
        >
          <PlusCircle size={18} />
          Adicionar treino
        </Button>
      </main>

      {/* Modal novo treino */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-md p-6 relative animate-fade-in">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-slate-500 hover:text-slate-700"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold text-slate-900 mb-4 text-center">
              Novo Treino
            </h2>

            <input
              type="text"
              placeholder="Ex: Treino A"
              value={newWorkoutName}
              onChange={(e) => setNewWorkoutName(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-lime-500"
            />

            <Button
              onClick={handleAddWorkout}
              className="w-full mt-5 bg-lime-600 hover:bg-lime-500 text-white font-semibold"
            >
              Salvar Treino
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}