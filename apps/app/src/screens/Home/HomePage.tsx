import { JSX } from "react"
import { ChevronRight, Clock, Dumbbell } from "lucide-react"
import { Button } from "../../components/ui/button"
import { Card } from "../../components/ui/card"
import { WeekStreak } from "./components/WeekStreak"

interface StreakDay {
  day: string
  date: number
  trained: boolean
}

interface Workout {
  name: string
  focus: string
  time: number
  exercises: number
  dayCompleted?: string
  imageUrl?: string
}

const userName = "Isabela"

const streakData: StreakDay[] = [
  { day: "DOM", date: 5, trained: false },
  { day: "SEG", date: 6, trained: true },
  { day: "TER", date: 7, trained: true },
  { day: "QUA", date: 8, trained: true },
  { day: "QUI", date: 9, trained: false },
  { day: "SEX", date: 10, trained: true },
  { day: "SAB", date: 11, trained: false },
]

const todayWorkout: Workout = {
  name: "Full Body",
  focus: "Força Geral + Resistência",
  time: 35,
  exercises: 8,
  imageUrl:
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&h=500&fit=crop&q=60",
}

const previousWorkouts: Workout[] = [
  {
    name: "Leg Day",
    focus: "Foco em pernas",
    time: 45,
    exercises: 7,
    dayCompleted: "Seg 7",
  },
  {
    name: "Lower Body",
    focus: "Foco em pernas e glúteos",
    time: 55,
    exercises: 10,
    dayCompleted: "Ter 6",
  },
]

export function HomePage(): JSX.Element {
  return (
    <main className="flex-grow p-6 space-y-8">
      {/* Cabeçalho */}
      <div className="mb-4">
        <p className="text-md text-slate-500">Bom dia,</p>
        <h2 className="text-4xl font-bold text-slate-900">{userName}</h2>
      </div>

      {/* Streak semanal */}
      <WeekStreak data={streakData} />

      {/* Treino do dia */}
      <Card className="flex overflow-hidden bg-white border border-slate-200 shadow-sm">
        <img
          src={todayWorkout.imageUrl ?? ""}
          onError={(e) => {
            e.currentTarget.src = "https://placehold.co/120x180/e2e8f0/e2e8f0?text="
          }}
          alt="Treino do dia"
          className="w-28 object-cover"
        />
        <div className="p-4 flex flex-col justify-between flex-grow">
          <div>
            <p className="font-bold text-lg text-slate-900">
              {todayWorkout.name}
            </p>
            <p className="text-sm text-slate-500 mb-3">
              {todayWorkout.focus}
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-1.5">
                <Clock size={14} className="text-lime-600" />{" "}
                {todayWorkout.time}min
              </div>
              <div className="flex items-center gap-1.5">
                <Dumbbell size={14} className="text-lime-600" />{" "}
                {todayWorkout.exercises} exercícios
              </div>
            </div>
          </div>
          <Button className="font-bold mt-3 bg-lime-600 hover:bg-lime-500 text-white">
            Começar treino <ChevronRight size={16} className="ml-1" />
          </Button>
        </div>
      </Card>

      {/* Treinos anteriores */}
      <div>
        <h3 className="text-xl font-semibold mb-3 text-slate-800">
          Treinos anteriores
        </h3>
        <div className="space-y-3">
          {previousWorkouts.map((workout) => (
            <Card
              key={workout.name}
              className="p-4 bg-white border border-slate-200 shadow-sm transition-colors active:bg-slate-50 cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold text-slate-900">{workout.name}</p>
                  <p className="text-sm text-slate-500">{workout.focus}</p>
                </div>
                <p className="text-xs text-slate-400">
                  {workout.dayCompleted}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} className="text-lime-600" />{" "}
                  {workout.time}min
                </div>
                <div className="flex items-center gap-1.5">
                  <Dumbbell size={14} className="text-lime-600" />{" "}
                  {workout.exercises} exercícios
                </div>
              </div>
            </Card>
          ))}
          <Button
            variant="outline"
            className="w-full mt-4 rounded-xl border border-slate-300 text-slate-600 hover:bg-slate-100"
          >
            Ver Histórico
          </Button>
        </div>
      </div>
    </main>
  )
}
