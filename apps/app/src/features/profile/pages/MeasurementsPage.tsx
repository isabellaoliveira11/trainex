import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../../components/ui/button"
import { ChevronLeft, Plus, ChevronRight, Scale, Loader2 } from "lucide-react"
import { bodyService } from "../services/bodyService"
import { BodyMeasurement } from "../types"

export function MeasurementsPage() {
  const navigate = useNavigate()
  const [history, setHistory] = useState<BodyMeasurement[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<"stats" | "list">("list")

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setIsLoading(true)
      const data = await bodyService.getHistory()
      setHistory(data)
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(
      dateString.includes("T") ? dateString : `${dateString}T00:00:00`
    )
    return date.toLocaleDateString("pt-BR")
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg)] animate-fade-in pb-24">

      {/* HEADER */}
      <header className="bg-[var(--color-card)] px-4 py-4 flex items-center justify-between border-b border-[var(--color-border)] sticky top-0 z-10">
        <button
          onClick={() => navigate("/profile")}
          className="p-2 -ml-2 text-[var(--color-muted)] hover:text-[var(--color-text)] transition"
        >
          <ChevronLeft size={22} />
        </button>

        <h1 className="text-base font-semibold text-[var(--color-text)]">
          Medidas Corporais
        </h1>

        <div className="w-8" />
      </header>

      {/* ABAS */}
      <div className="px-4 pt-4">
        <div className="flex bg-[var(--color-input)] rounded-xl p-1">
          <button
            onClick={() => setActiveTab("stats")}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition
              ${
                activeTab === "stats"
                  ? "bg-[var(--color-card)] text-[var(--color-text)] shadow-sm"
                  : "text-[var(--color-muted)]"
              }
            `}
          >
            Estatísticas
          </button>

          <button
            onClick={() => setActiveTab("list")}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition
              ${
                activeTab === "list"
                  ? "bg-[var(--color-card)] text-[var(--color-text)] shadow-sm"
                  : "text-[var(--color-muted)]"
              }
            `}
          >
            Histórico
          </button>
        </div>
      </div>

      {/* CONTEÚDO */}
      <main className="flex-1 px-4 pt-6 space-y-4">
        {isLoading ? (
          <div className="flex justify-center mt-10">
            <Loader2 className="animate-spin text-[var(--color-primary)]" />
          </div>
        ) : history.length === 0 ? (
          <div className="text-center mt-20 text-[var(--color-muted)]">
            <Scale size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-sm font-medium">Nenhuma medida registrada</p>
            <Button
              variant="link"
              className="mt-2"
              onClick={() => navigate("/profile/measurements/new")}
            >
              Registrar primeira medição
            </Button>
          </div>
        ) : (
          history.map((item) => (
            <div key={item.date} className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--color-muted)] ml-1">
                {formatDate(item.date)}
              </span>

              <div
                onClick={() =>
                  navigate(`/profile/measurements/${item.date}`)
                }
                className="bg-[var(--color-card)] border border-[var(--color-border)] rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-[var(--color-input)] transition active:scale-[0.98]"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--color-text)]">
                    Peso corporal
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    Registro diário
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-[var(--color-text)]">
                    {item.weight_kg} kg
                  </span>
                  <ChevronRight size={16} className="text-[var(--color-muted)]" />
                </div>
              </div>
            </div>
          ))
        )}
      </main>

      {/* BOTÃO FLUTUANTE */}
      <button
        onClick={() => navigate("/profile/measurements/new")}
        className="fixed bottom-24 right-6 w-14 h-14 bg-[var(--color-primary)] text-[var(--color-primary-foreground)] rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition active:scale-95"
      >
        <Plus size={26} strokeWidth={3} />
      </button>
    </div>
  )
}
