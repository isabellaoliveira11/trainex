import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../components/ui/button"
import { ChevronLeft, Plus, Lock, Clock, Eye, ArrowRight, X } from "lucide-react"

interface Serie {
  weight: number
  reps: number
  timestamp: string
}

interface ExerciseInfo {
  name: string
  muscle: string
  gifUrl?: string
}

export function ExerciseDetail() {  
  const { id, workoutId, exerciseId } = useParams()
  const navigate = useNavigate()

  const [weight, setWeight] = useState<number>(0)
  const [reps, setReps] = useState<number>(0)
  const [series, setSeries] = useState<Serie[]>([])
  const [timer, setTimer] = useState<number | null>(null)
  const [progress, setProgress] = useState({ current: 1, total: 1 })
  const [exerciseInfo, setExerciseInfo] = useState<ExerciseInfo | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // 🔹 Buscar informações do exercício
  useEffect(() => {
    setSeries([])
    setTimer(null)
    setExerciseInfo(null)
    setWeight(0)
    setReps(0)

    const stored = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    const key = `${id}-${workoutId}-${exerciseId}`
    setSeries(stored[key] || [])

    const plans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const plan = plans.find((p: any) => String(p.id) === id)
    const workout = plan?.workouts.find((w: any) => String(w.id) === workoutId)

    if (workout?.exerciseList) {
      const index = workout.exerciseList.findIndex((ex: any) => String(ex.id) === exerciseId)
      if (index >= 0) {
        const current = workout.exerciseList[index]
        setExerciseInfo({
          name: current.name,
          muscle: current.muscleGroup,
          gifUrl: current.gifUrl, // 🔹 adiciona o gif
        })
        setProgress({ current: index + 1, total: workout.exerciseList.length })
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [id, workoutId, exerciseId])

  // 🔹 Salvar histórico local
  const saveHistory = (updated: Serie[]) => {
    const stored = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    const key = `${id}-${workoutId}-${exerciseId}`
    stored[key] = updated
    localStorage.setItem("exerciseHistory", JSON.stringify(stored))
  }

  // 🔹 Adicionar série
  const handleAddSerie = () => {
    if (weight <= 0 || reps <= 0) return alert("Preencha peso e repetições!")
    const newSerie: Serie = {
      weight,
      reps,
      timestamp: new Date().toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
      }),
    }
    const updated = [newSerie, ...series]
    setSeries(updated)
    saveHistory(updated)
    setWeight(0)
    setReps(0)
    startRestTimer()
  }

  // 🔹 Timer de descanso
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

  // 🔹 Ir para o próximo exercício
  const handleNextExercise = () => {
    const plans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const plan = plans.find((p: any) => String(p.id) === id)
    const workout = plan?.workouts.find((w: any) => String(w.id) === workoutId)
    const index = workout?.exerciseList.findIndex((ex: any) => String(ex.id) === exerciseId)
    const next = workout?.exerciseList[index + 1]
    if (next) {
      navigate(`/workout/${id}/workout/${workoutId}/exercise/${next.id}`)
    } else {
      alert("🏁 Treino finalizado!")
      navigate(`/workout/${id}/workout/${workoutId}`)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100">
      {/* HEADER */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <button
          onClick={() => navigate(`/workout/${id}/workout/${workoutId}`)}
          className="text-slate-600 hover:text-lime-600"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-semibold text-slate-900">
          Exercício {progress.current}/{progress.total}
        </h1>
        <div className="w-6" />
      </header>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="flex-grow p-6 pb-28">
        {/* GIF + NOME */}
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <img
              src={
                exerciseInfo?.gifUrl ||
                "https://placehold.co/300x300/e2e8f0/e2e8f0?text=Sem+prévia"
              }
              alt={exerciseInfo?.name || "Exercício"}
              className="w-60 h-60 object-contain rounded-lg border border-slate-200 bg-white shadow-sm"
            />
            <button
              onClick={() => setIsModalOpen(true)}
              className="absolute bottom-2 right-2 flex items-center gap-1 bg-white/80 text-slate-700 text-xs font-medium px-2 py-1 rounded-full shadow hover:bg-white transition"
            >
              <Eye size={14} /> Ver execução
            </button>
          </div>
          <h2 className="text-lg font-semibold text-slate-800 mt-2">
            {exerciseInfo?.name || "Exercício"}
          </h2>
          <p className="text-sm text-slate-500">
            {exerciseInfo?.muscle || "Grupo muscular"}
          </p>
        </div>

        {/* CAMPOS DE SÉRIE */}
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
            <p className="text-xs text-slate-500 mb-1">Peso (kg)</p>
            <input
              type="number"
              value={weight || ""}
              onChange={(e) => setWeight(Number(e.target.value))}
              className="w-full border border-slate-300 rounded-lg px-2 py-1 text-center"
            />
          </div>
        </div>

        {/* BOTÃO ADICIONAR */}
        <Button
          onClick={handleAddSerie}
          className="w-full flex items-center justify-center gap-2 bg-lime-600 hover:bg-lime-500 text-white font-semibold rounded-xl py-3"
        >
          <Plus size={18} /> Adicionar Série
        </Button>

        {/* HISTÓRICO */}
        {series.length > 0 && (
          <div className="mt-6 animate-fade-in">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-semibold text-slate-800">Histórico</h3>
              <button
                onClick={() => alert("👁️ Em breve: visualização detalhada!")}
                className="text-slate-500 hover:text-lime-600 transition"
              >
                <Eye size={18} />
              </button>
            </div>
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
          </div>
        )}

        {/* PRÓXIMO EXERCÍCIO */}
        <Button
          onClick={handleNextExercise}
          className="w-full mt-8 flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl py-3"
        >
          Próximo exercício <ArrowRight size={18} />
        </Button>
      </main>

      {/* 🔹 MODAL FULLSCREEN DO GIF */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="relative max-w-md w-full p-4">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-2 right-2 text-white hover:text-lime-400 transition"
            >
              <X size={24} />
            </button>
            <img
              src={
                exerciseInfo?.gifUrl ||
                "https://placehold.co/400x400/e2e8f0/e2e8f0?text=Sem+prévia"
              }
              alt={exerciseInfo?.name}
              className="w-full h-auto rounded-lg border border-slate-300 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  )
}
