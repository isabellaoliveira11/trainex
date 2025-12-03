interface StreakDay {
  day: string
  date: number
  trained: boolean
}

interface WeekStreakProps {
  data: StreakDay[]
}

export function WeekStreak({ data }: WeekStreakProps) {
  return (
    <div className="flex gap-3 p-4 bg-slate-900 text-white rounded-xl">
      {data.map((day) => (
        <div key={day.date} className="text-center">
          <p className="text-xs">{day.day}</p>
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center mt-1 ${
              day.trained ? "bg-green-500" : "bg-slate-600"
            }`}
          >
            {day.date}
          </div>
        </div>
      ))}
    </div>
  )
}
