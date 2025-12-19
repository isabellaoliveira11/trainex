import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import {
  Share2,
  Home,
  Flame,
  Clock,
  Dumbbell,
  Zap,
  Check,
  Loader2,
  Trophy
} from "lucide-react"
import { Button } from "../../../components/ui/button"
import { workoutService } from "../services/workoutService"

/* ---------- TIPOS ---------- */
type WeekStatus = "done" | "today" | "missed" | "future"

interface WeekDay {
  day: string
  status: WeekStatus
}

interface ExerciseDone {
  id: number
  name: string
  sets: number
  reps: string
  weight: string
  image?: string
  isPR?: boolean
}

/* ---------- PAGE ---------- */
export function WorkoutFinished() {
  const navigate = useNavigate()

  const [stats, setStats] = useState({
    calories: 0,
    duration: "--",
    tonnage: "0 kg",
    exercises: 0,
    streak: 1
  })

  const [activeDays, setActiveDays] = useState<number[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // MOCK – depois vem do backend
  const exercises: ExerciseDone[] = [
    {
      id: 1,
      name: "Supino Reto",
      sets: 4,
      reps: "10 / 10 / 8 / 8",
      weight: "60 kg",
      isPR: true
    },
    {
      id: 2,
      name: "Crucifixo Inclinado",
      sets: 3,
      reps: "12 / 12 / 10",
      weight: "14 kg"
    },
    {
      id: 3,
      name: "Tríceps Pulley",
      sets: 3,
      reps: "12 / 12 / 12",
      weight: "45 kg"
    }
  ]

  useEffect(() => {
    loadAllData()
  }, [])

  const loadAllData = async () => {
    try {
      const [summary, weekActivity] = await Promise.all([
        workoutService.getLastSessionSummary(),
        workoutService.getWeekActivity()
      ])

      if (summary) setStats(summary)
      if (weekActivity) setActiveDays(weekActivity)
    } catch (e) {
      console.error(e)
    } finally {
      setIsLoading(false)
    }
  }

  /* ---------- SEMANA ---------- */
  const todayIndex = new Date().getDay()
  const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"]

  const weekProgress: WeekDay[] = weekDays.map((day, index) => {
    const isDone = activeDays.includes(index)
    const isToday = index === todayIndex

    if (isToday && isDone) return { day, status: "today" }
    if (isDone) return { day, status: "done" }
    if (index < todayIndex) return { day, status: "missed" }
    return { day, status: "future" }
  })

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[var(--color-bg)]">
        <Loader2 className="animate-spin text-[var(--color-primary)]" size={36} />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] animate-fade-in">
      <main className="flex-grow w-full max-w-md mx-auto p-6 space-y-6">

        {/* HEADER */}
        <div className="text-center">
          <h1 className="text-3xl font-black text-[var(--color-text)]">
            Treino concluído
          </h1>
          <p className="text-sm text-[var(--color-muted)]">
            Consistência gera resultado.
          </p>
        </div>

        {/* STREAK */}
        <div
          className="
            rounded-3xl p-6 text-[var(--color-primary-foreground)]
            bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)]
            shadow-lg relative overflow-hidden
          "
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />

          <div className="flex justify-between items-center relative z-10">
            <div>
              <p className="text-xs uppercase opacity-80">Sequência atual</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black">{stats.streak}</span>
                <span className="opacity-80">semanas</span>
              </div>
            </div>

            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center relative">
              <Flame className="fill-current" />
              <Zap className="absolute -top-1 -right-1 text-yellow-300" size={14} />
            </div>
          </div>
        </div>

        {/* CARD PRINCIPAL */}
        <div className="bg-[var(--color-card)] rounded-3xl p-6 border border-[var(--color-border)] space-y-6">

          {/* SEMANA */}
          <div className="flex justify-between">
            {weekProgress.map((item, i) => {
              let cls =
                "bg-transparent border-[var(--color-border)] text-[var(--color-muted)]"
              let content: React.ReactNode = item.day

              if (item.status === "done") {
                cls =
                  "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] border-[var(--color-primary)]"
              }

              if (item.status === "today") {
                cls =
                  "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] ring-2 ring-[var(--color-ring)] scale-110"
                content = <Check size={12} strokeWidth={4} />
              }

              return (
                <div
                  key={i}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center text-xs font-bold transition ${cls}`}
                >
                  {content}
                </div>
              )
            })}
          </div>

          {/* STATS */}
          <div className="grid grid-cols-2 gap-4">
            <Stat icon={Clock} label="Tempo" value={stats.duration} />
            <Stat icon={Dumbbell} label="Volume" value={stats.tonnage} />
          </div>

          {/* CALORIAS */}
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)]">
            <div className="p-2 rounded-full bg-[var(--color-primary)/10] text-[var(--color-primary)]">
              <Flame size={18} />
            </div>
            <div>
              <p className="text-xs uppercase text-[var(--color-muted)]">
                Calorias (estimado)
              </p>
              <p className="text-lg font-black text-[var(--color-text)]">
                {stats.calories}
              </p>
            </div>
          </div>

          {/* EXERCÍCIOS */}
          <div className="space-y-3">
            <h3 className="text-xs uppercase font-bold text-[var(--color-muted)]">
              Exercícios realizados
            </h3>

            {exercises.map(ex => (
              <div
                key={ex.id}
                className="
                  flex justify-between items-center
                  p-4 rounded-2xl border border-[var(--color-border)]
                  bg-[var(--color-bg)]
                "
              >
                <div>
                  <p className="font-semibold text-[var(--color-text)]">
                    {ex.name}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {ex.sets} séries • {ex.reps} • {ex.weight}
                  </p>
                </div>

                {ex.isPR && (
                  <div className="flex items-center gap-1 text-yellow-500 text-xs font-bold">
                    <Trophy size={14} /> PR
                  </div>
                )}
              </div>
            ))}
          </div>

          <Button className="w-full h-14 rounded-2xl font-bold">
            <Share2 className="mr-2" /> Compartilhar conquista
          </Button>
        </div>
      </main>

      <footer className="p-6">
        <Button variant="ghost" onClick={() => navigate("/")} className="w-full h-12">
          <Home className="mr-2" /> Voltar ao início
        </Button>
      </footer>
    </div>
  )
}

/* ---------- COMPONENTES AUX ---------- */
function Stat({
  icon: Icon,
  label,
  value
}: {
  icon: any
  label: string
  value: string
}) {
  return (
    <div className="p-4 rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)]">
      <div className="flex items-center gap-2 text-[var(--color-muted)] mb-1">
        <Icon size={14} />
        <span className="text-xs uppercase font-bold">{label}</span>
      </div>
      <span className="text-xl font-black text-[var(--color-text)]">
        {value}
      </span>
    </div>
  )
}
