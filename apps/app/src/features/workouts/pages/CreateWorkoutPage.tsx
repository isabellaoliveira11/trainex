import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"
import { Label } from "../../../components/ui/label"

export function CreatePlan() {
  const [planName, setPlanName] = useState("")
  const navigate = useNavigate()

  const handleCreatePlan = () => {
    if (!planName.trim()) return alert("Digite o nome do plano")

    const newPlan = {
      id: Date.now(),
      name: planName.trim(),
      createdAt: new Date().toISOString(),
      workouts: [],
    }

    const storedPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const updatedPlans = [...storedPlans, newPlan]
    localStorage.setItem("workoutPlans", JSON.stringify(updatedPlans))

    navigate("/workout")
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-white to-slate-100 px-6">
      <Card className="w-full max-w-md p-6 border border-slate-200 shadow-sm bg-white">
        <h2 className="text-2xl font-bold text-slate-900 mb-4 text-center">
          Criar novo plano
        </h2>

        <div className="space-y-3">
          <Label htmlFor="planName" className="text-sm text-slate-600">
            Nome do plano
          </Label>
          <Input
            id="planName"
            placeholder="Ex: Corpo Esculpido"
            value={planName}
            onChange={(e) => setPlanName(e.target.value)}
            className="border-slate-300"
          />
        </div>

        <Button
          onClick={handleCreatePlan}
          className="w-full mt-6 bg-lime-600 hover:bg-lime-500 text-white font-semibold"
        >
          Salvar Plano
        </Button>

        <Button
          variant="ghost"
          className="w-full mt-2 text-slate-500 hover:text-slate-700"
          onClick={() => navigate("/workout")}
        >
          Cancelar
        </Button>
      </Card>
    </div>
  )
}
