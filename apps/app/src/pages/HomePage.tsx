import { Button } from "../components/ui/button"
import { Card } from "../components/ui/card"
import { ChevronRight, Clock, Dumbbell } from "lucide-react"

// --- DADOS FALSOS (MOCK DATA) ---
const userName = "Isabela"
const streakData = [
  { day: "DOM", date: 5, trained: false },
  { day: "SEG", date: 6, trained: true },
  { day: "TER", date: 7, trained: true },
  { day: "QUA", date: 8, trained: false },
  { day: "QUI", date: 9, trained: true },
  { day: "SEX", date: 10, trained: true },
  { day: "SAB", date: 11, trained: true },
]
const todayWorkout = {
  name: "Full Body",
  focus: "Força Geral + Resistência",
  time: 35,
  exercises: 8,
  imageUrl:
    "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=500&h=500&fit=crop&q=60",
}
const previousWorkouts = [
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
// ---------------------------------

export function HomePage() {
  const todayIndex = new Date().getDay()

  return (
    <main className="flex-grow p-6 space-y-8 overflow-y-auto">
      <div className="mb-4">
        <p className="text-md text-muted-foreground">Bom dia,</p>
        <h2 className="text-4xl font-bold">{userName}</h2>
      </div>

      {/* CALENDÁRIO COM STREAK */}
      <div className="flex justify-between text-center relative">
        {streakData.map((item, index) => {
          const isTrained = item.trained
          const prevTrained = index > 0 && streakData[index - 1].trained
          const nextTrained =
            index < streakData.length - 1 && streakData[index + 1].trained

          const streakClasses = isTrained
            ? `bg-streak-done text-white 
              ${!prevTrained && "rounded-l-full"} 
              ${!nextTrained && "rounded-r-full"}`
            : "bg-transparent text-foreground border border-border rounded-full"

          return (
            <div
              key={item.day}
              className="flex flex-col items-center gap-3 flex-1 z-10"
            >
              <p className="text-xs font-semibold text-muted-foreground">
                {item.day}
              </p>
              <div
                className={`w-full h-9 flex items-center justify-center font-bold text-sm relative ${streakClasses}`}
              >
                <span>{item.date}</span>
                {index === todayIndex && (
                  <div className="absolute -bottom-2 w-1.5 h-1.5 bg-primary rounded-full" />
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* CARD DE TREINO DO DIA */}
      <Card className="bg-card border-border shadow-sm flex overflow-hidden rounded-xl hover:shadow-md transition">
        <img
          src={todayWorkout.imageUrl}
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/120x180/e2e8f0/e2e8f0?text="
          }}
          alt="Treino do dia"
          className="w-28 object-cover rounded-l-xl"
        />
        <div className="p-4 flex flex-col justify-between flex-grow">
          <div>
            <p className="font-bold text-lg">{todayWorkout.name}</p>
            <p className="text-sm text-muted-foreground mb-3">
              {todayWorkout.focus}
            </p>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Clock size={14} /> {todayWorkout.time}min
              </div>
              <div className="flex items-center gap-1.5">
                <Dumbbell size={14} /> {todayWorkout.exercises} exercícios
              </div>
            </div>
          </div>
          <Button className="font-bold mt-3">
            Começar treino <ChevronRight size={16} className="ml-1" />
          </Button>
        </div>
      </Card>

      {/* TREINOS ANTERIORES */}
      <div>
        <h3 className="text-xl font-semibold mb-3">Treinos anteriores</h3>
        <div className="space-y-3">
          {previousWorkouts.map((workout) => (
            <Card
              key={workout.name}
              className="bg-card border-border shadow-sm p-4 rounded-xl transition hover:shadow-md cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <div>
                  <p className="font-bold">{workout.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {workout.focus}
                  </p>
                </div>
                <p className="text-xs text-muted-foreground">
                  {workout.dayCompleted}
                </p>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} /> {workout.time}min
                </div>
                <div className="flex items-center gap-1.5">
                  <Dumbbell size={14} /> {workout.exercises} exercícios
                </div>
              </div>
            </Card>
          ))}
          <Button variant="outline" className="w-full mt-4 rounded-xl">
            Ver Histórico
          </Button>
        </div>
      </div>
    </main>
  )
}
