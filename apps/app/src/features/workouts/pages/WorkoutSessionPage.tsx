import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../../components/ui/button"
import { Card } from "../../../components/ui/card"
import {
  ChevronLeft,
  PlayCircle,
  PauseCircle,
  Dumbbell,
  Loader2
} from "lucide-react"
import { workoutService } from "../services/workoutService"
import { supabase } from "../../../lib/supabaseClient"

interface SessionExercise {
  id: string
  name: string
  muscleGroup: string
  gif: string | null
  targetSets: number
  targetReps: string
}

export function WorkoutSession() {
  const { id, workoutId } = useParams()
  const navigate = useNavigate()

  const [exercises, setExercises] = useState<SessionExercise[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [workoutName, setWorkoutName] = useState("")

  const [isStarted, setIsStarted] = useState(false)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [elapsed, setElapsed] = useState(0)
  const [intervalId, setIntervalId] = useState<number | null>(null)

  useEffect(() => {
    if (workoutId) {
      loadData()
    }

    return () => {
      clearInterval(intervalId ?? undefined)
    }
  }, [workoutId])

  const loadData = async () => {
    try {
      setIsLoading(true)

      const { data: wData } = await supabase
        .from("workouts")
        .select("name")
        .eq("id", workoutId)
        .single()

      if (wData) setWorkoutName(wData.name)

      const data = await workoutService.getWorkoutSessionDetails(workoutId!)
      setExercises(data)

      setIsStarted(false)
      setSessionId(null)
      setElapsed(0)
    } catch (error) {
      console.error("Erro ao carregar dados:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const startTimer = () => {
    clearInterval(intervalId ?? undefined)

    const startTime = Date.now()

    const id = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTime) / 1000))
    }, 1000)

    setIntervalId(id)
  }

  const handleToggleSession = async () => {
    if (isStarted) {
      try {
        clearInterval(intervalId ?? undefined)
        setIntervalId(null)

        if (sessionId) {
          await workoutService.finishSession(sessionId)
        }

        setIsStarted(false)
        setSessionId(null)
        setElapsed(0)

        navigate("/workout/finished")
      } catch (error) {
        console.error("Erro ao finalizar treino:", error)
        alert("Erro ao finalizar treino.")
      }
      return
    }

    try {
      const {
        data: { user }
      } = await supabase.auth.getUser()
      if (!user) return

      const session = await workoutService.startSession(workoutId!, user.id)

      setSessionId(session.id)
      setIsStarted(true)
      setElapsed(0)

      startTimer()
    } catch (error) {
      console.error("Erro ao iniciar:", error)
      alert("Não foi possível iniciar o treino.")
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-500 gap-2">
        <Loader2 className="animate-spin text-lime-600" size={32} />
        <p>Preparando a academia...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shadow-sm">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/workout/${id}`)}
            className="text-slate-600 hover:text-lime-600 transition"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-lg font-bold text-slate-900 truncate max-w-[150px]">
            {workoutName}
          </h1>
        </div>

        <Button
          onClick={handleToggleSession}
          className={`font-bold rounded-xl px-4 py-2 text-sm text-white transition-all ${
            isStarted
              ? "bg-red-500 hover:bg-red-600"
              : "bg-lime-600 hover:bg-lime-500"
          }`}
        >
          {isStarted ? (
            <>
              <PauseCircle size={18} className="mr-1" /> Finalizar
            </>
          ) : (
            <>
              <PlayCircle size={18} className="mr-1" /> Iniciar
            </>
          )}
        </Button>
      </header>

      {/* Cronômetro */}
      {isStarted && (
        <div className="flex items-center justify-center gap-2 py-3 bg-lime-50 border-b border-lime-100 sticky top-[60px] z-10">
          <div className="animate-pulse bg-lime-500 rounded-full w-2 h-2" />
          <p className="font-mono font-bold text-lime-800 text-lg tracking-widest">
            {formatTime(elapsed)}
          </p>
        </div>
      )}

      {/* Exercícios */}
      <main className="flex-grow p-4 pb-24 space-y-4 max-w-3xl mx-auto w-full">
        {exercises.map((ex) => (
          <Card
            key={ex.id}
            className={`flex items-center gap-4 p-3 border bg-white shadow-sm ${
              isStarted ? "" : "opacity-70 grayscale"
            }`}
          >
            <div className="w-16 h-16 rounded bg-slate-100 flex items-center justify-center overflow-hidden">
              {ex.gif ? (
                <img
                  src={ex.gif}
                  alt={ex.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Dumbbell className="text-slate-300" />
              )}
            </div>

            <div className="flex-grow">
              <p className="font-bold text-slate-800 text-sm">{ex.name}</p>
              <p className="text-xs text-lime-700">{ex.muscleGroup}</p>
              <p className="text-xs text-slate-500">
                Meta: {ex.targetSets}x {ex.targetReps}
              </p>
            </div>

            <button
              disabled={!isStarted}
              onClick={() =>
                navigate(
                  `/workout/${id}/workout/${workoutId}/exercise/${ex.id}?sessionId=${sessionId}`
                )
              }
              className={`p-3 rounded-full ${
                isStarted
                  ? "bg-lime-600 text-white"
                  : "bg-slate-100 text-slate-300"
              }`}
            >
              <Dumbbell size={20} />
            </button>
          </Card>
        ))}
      </main>
    </div>
  )
}
