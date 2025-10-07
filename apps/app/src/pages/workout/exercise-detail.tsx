import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../components/ui/button"
import { ChevronLeft, Plus, Lock, Clock } from "lucide-react"

interface Serie {
  weight: number
  reps: number
  timestamp: string
}

export function ExerciseDetail() {
  const { id, workoutId, exerciseId } = useParams()
  const navigate = useNavigate()

  const [weight, setWeight] = useState<number>(0)
  const [reps, setReps] = useState<number>(0)
  const [series, setSeries] = useState<Serie[]>([])
  const [timer, setTimer] = useState<number | null>(null)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    const key = `${id}-${workoutId}-${exerciseId}`
    if (stored[key]) setSeries(stored[key])
  }, [id, workoutId, exerciseId])

  const saveHistory = (updated: Serie[]) => {
    const stored = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    const key = `${id}-${workoutId}-${exerciseId}`
    stored[key] = updated
    localStorage.setItem("exerciseHistory", JSON.stringify(stored))
  }

  const handleAddSerie = () => {
    if (weight <= 0 || reps <= 0) return alert("Preencha peso e repetições!")
    const newSerie: Serie = {
      weight,
      reps,
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    }
    const updated = [newSerie, ...series]
    setSeries(updated)
    saveHistory(updated)
    setWeight(0)
    setReps(0)
    startRestTimer()
  }

  const startRestTimer = (duration: number = 60) => {
    setTimer(duration)
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (!prev || prev <= 1) {
          clearInterval(interval)
          return null
        }
        return prev - 1
      })
    }, 1000)
  }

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
        <h1 className="text-lg font-semibold text-slate-900">Leg Press Fechado</h1>
        <div className="w-6" />
      </header>

      {/* Imagem e nome */}
      <main className="flex-grow p-6 pb-28">
        <div className="flex flex-col items-center mb-6">
          <img
            src="https://www.fitnessonline.app/_next/image?url=%2Fimages%2Flegpress.png&w=1080&q=75"
            alt="Leg Press"
            className="w-60 h-60 object-contain"
          />
          <h2 className="text-lg font-semibold text-slate-800 mt-2">Leg Press Fechado</h2>
          <p className="text-sm text-slate-500">Quadríceps</p>
        </div>

        {/* Controles */}
        <div className="grid grid-cols-3 gap-3 mb-6 text-center">
          <div>
            <p className="text-xs text-slate-500 mb-1">Repetições</p>
            <input
              type="number"
              value={reps || ""}
              onChange={(e) => setReps(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-2 py-1 text-center"
            />
          </div>
          <div className="flex flex-col items-center justify-center">
            {timer ? (
              <>
                <Clock className="text-lime-600 mb-1" />
                <p className="text-lg font-bold text-slate-900">{timer}s</p>
              </>
            ) : (
              <>
                <Lock className="text-red-500 mb-1" />
                <p className="text-sm text-slate-500">Descanso</p>
              </>
            )}
          </div>
          <div>
            <p className="text-xs text-slate-500 mb-1">Quilos</p>
            <input
              type="number"
              value={weight || ""}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-2 py-1 text-center"
            />
          </div>
        </div>

        {/* Botão adicionar série */}
        <Button
          onClick={handleAddSerie}
          className="w-full flex items-center justify-center gap-2 bg-lime-600 hover:bg-lime-500 text-white font-semibold rounded-xl py-3"
        >
          <Plus size={18} /> Adicionar Série
        </Button>

        {/* Histórico */}
        <div className="mt-6">
          <h3 className="font-semibold text-slate-800 mb-2">Histórico</h3>
          {series.length === 0 ? (
            <p className="text-slate-500 text-sm">Nenhuma série registrada ainda.</p>
          ) : (
            <div className="space-y-2">
              {series.map((s, i) => (
                <div
                  key={i}
                  className="flex justify-between text-sm bg-white border border-slate-200 rounded-lg px-3 py-2"
                >
                  <span>
                    {s.weight} kg × {s.reps} rep
                  </span>
                  <span className="text-slate-500">{s.timestamp}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
