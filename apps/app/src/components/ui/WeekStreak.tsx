export interface WeekStreakProps {
  data: {
    day: string
    date: number
    trained: boolean
  }[]
}

export function WeekStreak({ data }: WeekStreakProps) {
  return (
    <div
      className="
        w-full flex items-center justify-between
        bg-[var(--color-card)]
        rounded-2xl
        p-4
        border border-[var(--color-border)]
      "
    >
      {data.map((item) => (
        <div
          key={item.day}
          className="flex flex-col items-center justify-center gap-2 flex-1"
        >
          {/* Dia da semana */}
          <p className="text-[10px] font-medium uppercase text-[var(--color-muted)]">
            {item.day}
          </p>

          {/* Círculo */}
          <div
            className={`
              w-8 h-8 rounded-full flex items-center justify-center
              text-xs font-semibold transition-all
              ${
                item.trained
                  ? "bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-sm"
                  : "border border-[var(--color-border)] text-[var(--color-muted)]"
              }
            `}
          >
            {item.date}
          </div>
        </div>
      ))}
    </div>
  )
}
