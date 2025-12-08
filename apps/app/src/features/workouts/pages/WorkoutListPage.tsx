import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import { PlusCircle, Dumbbell, Trash2, X } from "lucide-react"

interface WorkoutPlan {
  id: number
  name: string
  createdAt: string
  workouts: {
    id: number
    name: string
    exercises: number
  }[]
}

export function WorkoutIndex() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newPlanName, setNewPlanName] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    const storedPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    setPlans(storedPlans)
  }, [])

  const handleCreatePlan = () => {
    if (!newPlanName.trim()) return

    const newPlan: WorkoutPlan = {
      id: Date.now(),
      name: newPlanName.trim(),
      createdAt: new Date().toISOString(),
      workouts: [],
    }

    const updatedPlans = [...plans, newPlan]
    setPlans(updatedPlans)
    localStorage.setItem("workoutPlans", JSON.stringify(updatedPlans))

    setNewPlanName("")
    setIsModalOpen(false)
  }

  const handleDelete = (id: number) => {
    if (!confirm("Tem certeza que deseja excluir este plano?")) return
    const updated = plans.filter((p) => p.id !== id)
    setPlans(updated)
    localStorage.setItem("workoutPlans", JSON.stringify(updated))
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100 p-6">
      {/* Cabeçalho */}
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Meus Planos</h1>
        <Button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-lime-600 hover:bg-lime-500 text-white font-semibold shadow-sm"
        >
          <PlusCircle size={18} /> Novo Plano
        </Button>
      </header>

      {/* Lista de planos */}
      {plans.length === 0 ? (
        <div className="text-center text-slate-500 mt-16">
          <p className="text-sm mb-3">Você ainda não criou nenhum plano.</p>
          <Button
            onClick={() => setIsModalOpen(true)}
            className="bg-lime-600 hover:bg-lime-500 text-white font-semibold rounded-xl"
          >
            Criar meu primeiro plano
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className="p-4 bg-white border border-slate-200 shadow-sm flex justify-between items-center transition hover:shadow-md hover:border-lime-200 cursor-pointer"
            >
              <div>
                <h3 className="font-bold text-slate-900">{plan.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Criado em {new Date(plan.createdAt).toLocaleDateString("pt-BR")}
                </p>
              </div>

              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate(`/workout/${plan.id}`)} 
                  className="flex items-center gap-1 text-slate-600 hover:text-lime-600"
                >
                  <Dumbbell size={14} /> Abrir
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => handleDelete(plan.id)}
                  className="text-red-500 hover:text-red-600"
                >
                  <Trash2 size={15} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal de criação */}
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
              Novo Plano de Treino
            </h2>

            <input
              type="text"
              placeholder="Ex: Corpo Esculpido"
              value={newPlanName}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setNewPlanName(e.target.value)
              }
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-lime-500"
            />

            <Button
              onClick={handleCreatePlan}
              className="w-full mt-5 bg-lime-600 hover:bg-lime-500 text-white font-semibold"
            >
              Salvar Plano
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
