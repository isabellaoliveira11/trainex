import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import { ChevronLeft, PlusCircle, Trash2, X, PlayCircle, Loader2 } from "lucide-react"
import { WorkoutPlanDetails } from "../types"
import { workoutService } from "../services/workoutService"

export function PlanDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  
  const [plan, setPlan] = useState<WorkoutPlanDetails | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newWorkoutName, setNewWorkoutName] = useState("")
  const [isDeletingPlan, setIsDeletingPlan] = useState(false)

  useEffect(() => {
    if (id) loadPlanDetails(id);
  }, [id])

  const loadPlanDetails = async (planId: string) => {
    try {
      setIsLoading(true);
      const data = await workoutService.getPlanDetails(planId);
      setPlan(data);
    } catch (error) {
      console.error("Erro ao carregar detalhes:", error);
      navigate("/workout"); 
    } finally {
      setIsLoading(false);
    }
  }

  const handleDeletePlan = async () => {
    if (!plan || !confirm(`Tem certeza que deseja excluir a ficha "${plan.name}" inteira?`)) return;

    setIsDeletingPlan(true);
    try {
        await workoutService.deletePlan(plan.id);
        navigate("/workout"); 
    } catch (error) {
        console.error("Erro ao excluir plano:", error);
        alert("Erro ao excluir o plano.");
        setIsDeletingPlan(false);
    }
  }

  const handleAddWorkout = async () => {
    if (!plan || !newWorkoutName.trim()) return

    try {
      const newWorkout = await workoutService.createWorkout(plan.id, newWorkoutName.trim());
      const updatedWorkouts = [...plan.workouts, { ...newWorkout, workout_exercises: [] }];
      setPlan({ ...plan, workouts: updatedWorkouts });

      setNewWorkoutName("");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Erro ao criar treino:", error);
      alert("Erro ao adicionar treino.");
    }
  }

  const handleDeleteWorkout = async (workoutId: string) => {
    if (!plan || !confirm("Tem certeza que deseja remover este treino específico?")) return

    try {
      const updatedWorkouts = plan.workouts.filter((w) => w.id !== workoutId);
      setPlan({ ...plan, workouts: updatedWorkouts });

      await workoutService.deleteWorkout(workoutId);
    } catch (error) {
      console.error("Erro ao deletar:", error);
      alert("Erro ao remover treino.");
      if (id) loadPlanDetails(id); 
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-50">
        <Loader2 className="animate-spin text-lime-600" size={32} />
      </div>
    )
  }

  if (!plan) return null;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100 animate-fade-in">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <button
          onClick={() => navigate("/workout")}
          className="text-slate-600 hover:text-lime-600 transition"
        >
          <ChevronLeft size={24} />
        </button>
        
        <h1 className="text-xl font-semibold text-slate-900 truncate max-w-[200px]">{plan.name}</h1>
        
        <button 
            onClick={handleDeletePlan}
            disabled={isDeletingPlan}
            className="text-red-400 hover:text-red-600 hover:bg-red-50 p-2 rounded-full transition"
            title="Excluir Ficha Inteira"
        >
            {isDeletingPlan ? <Loader2 size={20} className="animate-spin"/> : <Trash2 size={20} />}
        </button>
      </header>

      {/* Conteúdo */}
      <main className="flex-grow p-6 space-y-6 pb-28">
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Criado em {new Date(plan.created_at).toLocaleDateString("pt-BR")}
          </p>
        </div>

        <h2 className="text-lg font-bold text-slate-800 mb-3">Treinos deste plano</h2>

        {plan.workouts.length === 0 ? (
          <div className="text-center py-10 border-2 border-dashed border-slate-200 rounded-xl">
            <p className="text-slate-500 text-sm mb-2">Nenhum treino (A, B, C) criado.</p>
            <Button onClick={() => setIsModalOpen(true)} variant="link" className="text-lime-600">
              Criar o primeiro
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {plan.workouts.map((w) => {
              const exerciseCount = w.workout_exercises?.[0]?.count || 0;

              return (
                <Card
                  key={w.id}
                  className="flex items-center justify-between p-4 border border-slate-200 bg-white shadow-sm hover:border-lime-300 transition"
                >
                  <div className="flex-1">
                    <p className="font-semibold text-slate-900">{w.name}</p>
                    <p className="text-xs text-slate-500 mt-1">
                      {exerciseCount} exercícios cadastrados
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      onClick={() =>
                        exerciseCount > 0
                          ? navigate(`/workout/${plan.id}/workout/${w.id}`)
                          : navigate(`/workout/${plan.id}/workout/${w.id}/select`)
                      }
                      className="bg-lime-600 hover:bg-lime-500 text-white flex items-center gap-1 shadow-sm"
                    >
                      {exerciseCount > 0 ? (
                        <>
                          <PlayCircle size={16} /> Treinar
                        </>
                      ) : (
                        <>
                          <PlusCircle size={16} /> Montar
                        </>
                      )}
                    </Button>

                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleDeleteWorkout(w.id)
                      }}
                      className="text-red-400 hover:text-red-600 hover:bg-red-50 px-2"
                    >
                      <Trash2 size={16} />
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        <Button
          onClick={() => setIsModalOpen(true)}
          className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl mt-4 h-12 shadow-md"
        >
          <PlusCircle size={18} />
          Adicionar Treino (ex: B, C)
        </Button>
      </main>

      {/* Modal permanece igual */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-md p-6 relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-3 right-3 text-slate-400 hover:text-slate-600"
            >
              <X size={20} />
            </button>

            <h2 className="text-xl font-bold text-slate-900 mb-1 text-center">
              Novo Treino
            </h2>
            <p className="text-xs text-slate-500 text-center mb-6">
              Dê um nome para identificar o dia (ex: Costas e Bíceps)
            </p>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Nome do treino (ex: Treino A)"
                value={newWorkoutName}
                autoFocus
                onChange={(e) => setNewWorkoutName(e.target.value)}
                className="w-full border border-slate-300 rounded-lg px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-lime-500 transition"
              />

              <Button
                onClick={handleAddWorkout}
                disabled={!newWorkoutName.trim()}
                className="w-full bg-lime-600 hover:bg-lime-500 text-white font-bold py-6 rounded-xl text-lg shadow-lime-200 shadow-lg disabled:opacity-50 disabled:shadow-none transition-all"
              >
                Criar Treino
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}