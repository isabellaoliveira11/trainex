import { useNavigate } from "react-router-dom"
import { Flame, Clock, Dumbbell, Check, Share2, ArrowLeft } from "lucide-react"
import { Button } from "../../../components/ui/button"

export function WorkoutSharePage() {
  const navigate = useNavigate()

  // 🔹 MOCK por enquanto (depois liga no service)
  const stats = {
    streak: 12,
    duration: "52 min",
    tonnage: "3.2 ton",
    calories: 420
  }

  const week = ["D", "S", "T", "Q", "Q", "S", "S"]
  const activeDays = [1, 2, 3] 
  const todayIndex = 3

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center p-6 animate-fade-in">

      {/* Header */}
      <div className="w-full max-w-md flex items-center gap-3 mb-6">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="text-[var(--color-muted)]" />
        </button>
        <span className="text-sm font-semibold text-[var(--color-text)]">
          Compartilhar conquista
        </span>
      </div>

      {/* CARD DE COMPARTILHAMENTO */}
      <div
        className="
          w-full max-w-md rounded-[2rem] p-8
          bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-light)]
          text-[var(--color-primary-foreground)]
          shadow-xl relative overflow-hidden
        "
      >
        {/* Glow */}
        <div className="absolute -top-20 -right-20 w-60 h-60 bg-white/10 rounded-full blur-3xl" />

        {/* Marca */}
        <div className="flex justify-between items-start mb-8 relative z-10">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
            <Flame size={14} className="fill-current" />
            Trainex
          </div>
          <span className="text-xs opacity-80">Hoje</span>
        </div>

        {/* STREAK */}
        <div className="text-center mb-8 relative z-10">
          <div className="text-[88px] leading-none font-black tracking-tight">
            {stats.streak}
          </div>
          <div className="text-lg font-semibold uppercase tracking-widest opacity-90">
            Semanas seguidas
          </div>
        </div>

        {/* Semana */}
        <div className="flex justify-center gap-2 mb-10 relative z-10">
          {week.map((d, i) => {
            const active = activeDays.includes(i)
            const today = i === todayIndex

            return (
              <div
                key={i}
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center text-xs font-black
                  ${active
                    ? "bg-white text-[var(--color-primary)]"
                    : "bg-white/20 text-white/40"}
                  ${today ? "ring-2 ring-white scale-110" : ""}
                `}
              >
                {today ? <Check size={14} strokeWidth={4} /> : d}
              </div>
            )
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-6 relative z-10 border-t border-white/20 pt-6">
          <ShareStat icon={Clock} label="Tempo" value={stats.duration} />
          <ShareStat icon={Dumbbell} label="Volume" value={stats.tonnage} />
        </div>
      </div>

      {/* Ações */}
      <div className="w-full max-w-md mt-8 space-y-3">
        <Button className="w-full h-14 rounded-xl font-bold">
          <Share2 className="mr-2" />
          Compartilhar
        </Button>

        <Button
          variant="ghost"
          className="w-full h-12 text-[var(--color-muted)]"
          onClick={() => navigate("/")}
        >
          Voltar ao início
        </Button>
      </div>
    </div>
  )
}

/* ---------- COMPONENTE AUX ---------- */
function ShareStat({ icon: Icon, label, value }: any) {
  return (
    <div>
      <div className="flex items-center gap-2 text-xs uppercase opacity-70 mb-1">
        <Icon size={14} />
        {label}
      </div>
      <div className="text-2xl font-black">
        {value}
      </div>
    </div>
  )
}
