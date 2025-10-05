import * as React from "react"

export interface WeekStreakProps {
  data: { day: string; date: number; trained: boolean }[]
}

export function WeekStreak({ data }: WeekStreakProps) {
  return (
    <div className="w-full flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
      {data.map((item) => (
        <div
          key={item.day}
          className="flex flex-col items-center justify-center gap-2 flex-1"
        >
          {/* Dia da semana */}
          <p className="text-[10px] font-medium text-slate-500 uppercase">
            {item.day}
          </p>

          {/* Círculo com número */}
          <div
            className={`w-8 h-8 rounded-full transition-all duration-300 flex items-center justify-center text-xs font-semibold
            ${
              item.trained
                ? "bg-lime-500 text-white shadow-[0_0_8px_rgba(132,204,22,0.4)]"
                : "border border-slate-300 text-slate-500 bg-transparent"
            }`}
          >
            {item.date}
          </div>
        </div>
      ))}
    </div>
  )
}
