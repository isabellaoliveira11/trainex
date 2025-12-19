import {
  Calendar,
  Dumbbell,
  Flame,
  Trophy,
  ArrowUpRight,
  TrendingUp
} from "lucide-react"
import type { ReactNode } from "react"

export default function ProgressPage() {
  /* ================= MOCK DATA ================= */

  const currentMonth = "Janeiro 2026"

  const streak = {
    currentWeeks: 7
  }

  const monthlySummary = {
    workouts: 15,
    time: "14h 20min",
    volume: "54.2 ton"
  }

  // Calendário mensal
  const calendarDays = Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    trained: [1,2,3,5,6,8,9,10,12,14,15,17,18,20,22,23,25].includes(i + 1)
  }))

  const weekDays = ["S", "T", "Q", "Q", "S", "S", "D"]

  // Gráfico mensal
  const workoutsByMonth = [
    { month: "Jan", value: 15 },
    { month: "Fev", value: 12 },
    { month: "Mar", value: 18 },
    { month: "Abr", value: 9 },
    { month: "Mai", value: 20 },
    { month: "Jun", value: 14 }
  ]

  // PRs da semana
  const weeklyPRs = [
    {
      exercise: "Supino Reto",
      current: "80 kg",
      previous: "76 kg",
      date: "Há 2 dias"
    },
    {
      exercise: "Agachamento Livre",
      current: "110 kg",
      previous: "105 kg",
      date: "Hoje"
    }
  ]

  const highestValue = Math.max(...workoutsByMonth.map(i => i.value))

  return (
    <div className="min-h-screen bg-slate-50 p-6 pb-28 font-sans animate-fade-in">

      {/* HEADER */}
      <header className="mb-6 pt-4 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Progresso
          </h1>
          <p className="text-sm text-slate-500 font-medium">
            Seu histórico de conquistas
          </p>
        </div>
        <div className="bg-slate-200 text-slate-600 text-[10px] font-bold px-2 py-1 rounded mb-1">
          BETA
        </div>
      </header>

      {/* STREAK – SEMANAS */}
      <section className="bg-white border border-slate-100 rounded-3xl p-5 mb-6 flex items-center gap-4 shadow-sm shadow-slate-200/50 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-orange-100 rounded-full blur-3xl opacity-20 -mr-10 -mt-10 pointer-events-none" />

        <div className="p-3.5 rounded-2xl bg-orange-50 text-orange-500 ring-4 ring-orange-50/50">
          <Flame size={24} className="fill-orange-500 animate-pulse" />
        </div>

        <div>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-0.5">
            Sequência atual
          </p>
          <p className="text-2xl font-black text-slate-800">
            {streak.currentWeeks} semanas
          </p>
        </div>
      </section>

      {/* CALENDÁRIO */}
      <section className="bg-white border border-slate-100 rounded-3xl p-5 mb-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-slate-800 font-bold">
            <div className="p-2 bg-slate-50 rounded-lg text-slate-500">
              <Calendar size={18} />
            </div>
            {currentMonth}
          </div>
          <button className="text-xs font-bold text-lime-600 bg-lime-50 px-3 py-1.5 rounded-lg hover:bg-lime-100 transition-colors">
            Ver todos
          </button>
        </div>

        {/* Dias da semana */}
        <div className="grid grid-cols-7 mb-2 text-center text-[10px] text-slate-400 font-bold uppercase tracking-wide">
          {weekDays.map(day => (
            <span key={day}>{day}</span>
          ))}
        </div>

        {/* Dias */}
        <div className="grid grid-cols-7 gap-2 text-center text-xs">
          {calendarDays.map(day => (
            <div
              key={day.day}
              className={`aspect-square rounded-xl flex items-center justify-center font-bold transition-all
                ${
                  day.trained
                    ? "bg-lime-500 text-white shadow-md shadow-lime-500/20"
                    : "bg-slate-50 text-slate-300"
                }`}
            >
              {day.trained ? <Dumbbell size={14} /> : day.day}
            </div>
          ))}
        </div>
      </section>

      {/* RESUMO */}
      <section className="grid grid-cols-3 gap-3 mb-6">
        <SummaryCard label="Treinos" value={monthlySummary.workouts} icon={<Dumbbell size={14} />} />
        <SummaryCard label="Tempo" value={monthlySummary.time} icon={<Calendar size={14} />} />
        <SummaryCard label="Volume" value={monthlySummary.volume} icon={<TrendingUp size={14} />} />
      </section>

      {/* GRÁFICO */}
      <section className="bg-white border border-slate-100 rounded-3xl p-5 mb-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <p className="font-bold text-slate-800">Treinos por mês</p>
          <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-full font-bold">
            2026
          </span>
        </div>

        <div className="flex items-end gap-3 h-40">
          {workoutsByMonth.map(item => {
            const isHighest = item.value === highestValue

            return (
              <div key={item.month} className="flex flex-col items-center gap-2 w-full group">
                <div className="w-full relative flex items-end h-full">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500
                      ${isHighest ? "bg-slate-800" : "bg-slate-200 group-hover:bg-slate-300"}`}
                    style={{ height: `${item.value * 4}px` }}
                  />
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-0.5 rounded opacity-0 group-hover:opacity-100">
                    {item.value}
                  </div>
                </div>
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  {item.month}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* PRs */}
      <section className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4 text-slate-800 font-bold">
          <div className="p-1.5 bg-yellow-50 rounded-lg text-yellow-500">
            <Trophy size={18} className="fill-yellow-500" />
          </div>
          Recordes da semana
        </div>

        <div className="space-y-3">
          {weeklyPRs.map(pr => (
            <div
              key={pr.exercise}
              className="flex items-center justify-between p-3 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-sm transition-all"
            >
              <div>
                <p className="font-bold text-slate-800 text-sm">{pr.exercise}</p>
                <p className="text-xs text-slate-400 mt-0.5 font-medium">
                  {pr.date} • Anterior: {pr.previous}
                </p>
              </div>

              <div className="text-right">
                <p className="text-lg font-black text-slate-800 flex items-center gap-1 justify-end">
                  {pr.current}
                  <ArrowUpRight size={14} className="text-lime-500" />
                </p>
                <span className="text-[9px] font-bold bg-lime-100 text-lime-700 px-2 py-0.5 rounded-full border border-lime-200">
                  NOVO PR
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

/* ========== TIPAGEM CORRETA ========== */

interface SummaryCardProps {
  label: string
  value: string | number
  icon: ReactNode
}

function SummaryCard({ label, value, icon }: SummaryCardProps) {
  return (
    <div className="bg-white border border-slate-100 rounded-2xl p-3 shadow-sm flex flex-col justify-between min-h-[80px]">
      <div className="text-slate-400 mb-1">{icon}</div>
      <div>
        <p className="text-lg font-black text-slate-800 leading-none">{value}</p>
        <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">
          {label}
        </p>
      </div>
    </div>
  )
}
