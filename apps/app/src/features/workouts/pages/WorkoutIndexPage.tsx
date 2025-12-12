import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import { PlusCircle, Trash2, X, Loader2 } from "lucide-react"
import { WorkoutPlan } from "../types"
import { workoutService } from "../services/workoutService"

export function WorkoutIndex() {
  const [plans, setPlans] = useState<WorkoutPlan[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [newPlanName, setNewPlanName] = useState("")
  const navigate = useNavigate()

  useEffect(() => {
    loadPlans();
  }, [])

  const loadPlans = async () => {
    try {
      setIsLoading(true);
      const data = await workoutService.getPlans();
      setPlans(data);
    } catch (error) {
      console.error("Erro ao carregar planos:", error);
    } finally {
      setIsLoading(false);
    }
  }

  const handleCreatePlan = async () => {
    if (!newPlanName.trim()) return

    try {
      // 1. Manda pro banco
      const newPlan = await workoutService.createPlan(newPlanName.trim());
      
      // 2. Atualiza a lista na tela (adiciona no topo)
      setPlans([newPlan, ...plans]); 
      
      // 3. Limpa o formulário
      setNewPlanName("");
      setIsModalOpen(false);
    } catch (error) {
      console.error("Erro ao criar:", error);
      alert("Erro ao criar plano. Tente novamente.");
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este plano?")) return

    try {
      // Optimistic Update: Remove da tela antes de confirmar no banco (para parecer rápido)
      setPlans(plans.filter((p) => p.id !== id));

      // Manda a ordem de deletar pro banco
      await workoutService.deletePlan(id);
    } catch (error) {
      console.error("Erro ao deletar:", error);
      alert("Erro ao excluir. Tente novamente.");
      loadPlans(); 
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100 p-6 animate-fade-in">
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

      {/* Loading State e Lista */}
      {isLoading ? (
        <div className="flex justify-center mt-20">
          <Loader2 className="animate-spin text-lime-600" size={32} />
        </div>
      ) : plans.length === 0 ? (
        <div className="text-center text-slate-500 mt-16">
          <p className="text-sm mb-3">Você ainda não criou nenhum plano.</p>
          <Button onClick={() => setIsModalOpen(true)} className="bg-lime-600 text-white">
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
              {/* Área clicável que leva aos detalhes */}
              <div onClick={() => navigate(`/workout/${plan.id}`)} className="flex-1">
                <h3 className="font-bold text-slate-900">{plan.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Criado em {new Date(plan.created_at).toLocaleDateString("pt-BR")}
                </p>
              </div>

              {/* Botões de Ação */}
              <div className="flex gap-3">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={(e) => {
                    e.stopPropagation(); // Impede que o clique no lixo abra o plano
                    handleDelete(plan.id);
                  }}
                  className="text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 size={18} />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal de Criação */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
          <div className="bg-white rounded-2xl shadow-lg w-[90%] max-w-md p-6 relative">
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
              placeholder="Ex: Hipertrofia A/B"
              value={newPlanName}
              onChange={(e) => setNewPlanName(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-lime-500 outline-none"
            />
            <Button
              onClick={handleCreatePlan}
              className="w-full mt-5 bg-lime-600 hover:bg-lime-500 text-white"
            >
              Salvar Plano
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}