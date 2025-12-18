import { useEffect, useState } from "react"
import { ArrowLeft, User, Ruler, Dumbbell, Target, MapPin, Scale, Mail } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../../../lib/supabaseClient"

import { profileService } from "../services/profileService"
import { bodyService } from "../services/bodyService"
import { UserProfile } from "../types"

export function ProfileDataPage() {
  const navigate = useNavigate()

  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [email, setEmail] = useState("")
  const [weight, setWeight] = useState<number | null>(null)
  const [weightDate, setWeightDate] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setLoading(true)

      // Auth → email
      const { data: { user } } = await supabase.auth.getUser()
      if (user?.email) setEmail(user.email)

      // Profile
      const profileData = await profileService.getProfile()
      setProfile(profileData)

      // Peso atual
      const history = await bodyService.getHistory()
      if (history.length > 0) {
        setWeight(history[0].weight_kg)
        setWeightDate(history[0].date)
      }

    } catch (err) {
      console.error("Erro ao carregar dados do perfil:", err)
    } finally {
      setLoading(false)
    }
  }

  //  Nome com fallback 
  const displayName =
    profile?.full_name ||
    email.split("@")[0] ||
    "Usuário"

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--color-bg)]">
        <span className="text-sm text-[var(--color-muted)]">
          Carregando dados...
        </span>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] pb-24">

      {/* ===== HEADER ===== */}
      <header className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)]">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-[var(--color-muted)]" />
        </button>
        <h1 className="text-base font-semibold">Dados Pessoais</h1>
      </header>

      <main className="p-4 space-y-6">

        {/* ===== IDENTIDADE ===== */}
        <section className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-4 space-y-3">
          <InfoRow icon={User} label="Nome" value={displayName} />
          <InfoRow icon={Mail} label="Email" value={email || "—"} />
        </section>

        {/* ===== PERFIL ===== */}
        <section className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-4 space-y-3">
          <InfoRow icon={Ruler} label="Altura" value={profile?.height ? `${profile.height} cm` : "—"} />
          <InfoRow icon={User} label="Gênero" value={profile?.gender || "—"} />
          <InfoRow icon={Target} label="Objetivo" value={profile?.goal || "—"} />
          <InfoRow icon={Dumbbell} label="Nível" value={profile?.level || "—"} />
          <InfoRow icon={Dumbbell} label="Frequência" value={profile?.frequency || "—"} />
          <InfoRow icon={MapPin} label="Local de treino" value={profile?.location || "—"} />
        </section>

        {/* ===== MEDIDAS ===== */}
        <section className="bg-[var(--color-card)] rounded-xl border border-[var(--color-border)] p-4 space-y-3">
          <InfoRow
            icon={Scale}
            label="Peso atual"
            value={weight ? `${weight} kg` : "—"}
            sub={weightDate ? `Registrado em ${weightDate}` : undefined}
          />
        </section>

      </main>
    </div>
  )
}

/* ---------- COMPONENTE INFO ROW ---------- */

function InfoRow({
  icon: Icon,
  label,
  value,
  sub
}: {
  icon: any
  label: string
  value: string
  sub?: string
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-full bg-[var(--color-muted-bg)] flex items-center justify-center">
        <Icon size={16} className="text-[var(--color-muted)]" />
      </div>
      <div>
        <p className="text-xs text-[var(--color-muted)]">{label}</p>
        <p className="text-sm font-medium text-[var(--color-text)]">{value}</p>
        {sub && (
          <p className="text-[10px] text-[var(--color-muted)]">{sub}</p>
        )}
      </div>
    </div>
  )
}
