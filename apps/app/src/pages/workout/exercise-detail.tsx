import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import { Button } from "../../components/ui/button"
import { ChevronLeft, Plus, Clock, ArrowRight, Dumbbell, Trash2 } from "lucide-react"

interface Serie {
  weight: number
  reps: number
  timestamp: string
}

interface Exercise {
  id: number
  name: string
  muscleGroup: string
  gif?: string
}

// === LISTA MESTRA ===
const EXERCISES_MASTER: Exercise[] = [
  // --- PEITORAL ---
  { id: 101, name: "Supino Reto com Barra", muscleGroup: "Peitoral", gif: "/Peitoral/supindo-reto-barra.gif" },
  { id: 102, name: "Supino Inclinado Halteres", muscleGroup: "Peitoral", gif: "/Peitoral/supino-inclinado-com-halteres.gif" },
  { id: 103, name: "Crucifixo Inclinado", muscleGroup: "Peitoral", gif: "/Peitoral/crucifixo-inclinado-banco-com-halteres.gif" },
  { id: 104, name: "Voador / Peck Deck", muscleGroup: "Peitoral", gif: "/Peitoral/voador-no-pec-deck.gif" },
  { id: 105, name: "Crossover Polia Alta", muscleGroup: "Peitoral", gif: "/Peitoral/cross-over-polia-alta.gif" },
  { id: 106, name: "Supino Articulado", muscleGroup: "Peitoral", gif: "/Peitoral/supino-articulado-maquina.gif" },
  { id: 107, name: "Supino Declinado", muscleGroup: "Peitoral", gif: "/Peitoral/supino-declinado-barra.gif" },
  { id: 108, name: "Supino na Máquina", muscleGroup: "Peitoral", gif: "/Peitoral/supino-na-maquina.gif" },

  // --- COSTAS ---
  { id: 201, name: "Puxada Frontal", muscleGroup: "Costas", gif: "/Costas/pulley-pegada-aberta.gif" },
  { id: 202, name: "Remada Curvada", muscleGroup: "Costas", gif: "/Costas/remanda-curvada-barra.gif" },
  { id: 203, name: "Remada Baixa Triângulo", muscleGroup: "Costas", gif: "/Costas/remada-beixa-no-pulley-triangulo.gif" },
  { id: 204, name: "Puxada Costas (Nuca)", muscleGroup: "Costas", gif: "/Costas/pulley-pegada-aberta-atras-da-nuca.gif" },
  { id: 205, name: "Remada Cavalinho", muscleGroup: "Costas", gif: "/Costas/remada-cavalinha-pegada-aberta.gif" },
  { id: 206, name: "Serrote (Unilateral)", muscleGroup: "Costas", gif: "/Costas/remanda-unil-com-apoio-banco.gif" },
  { id: 207, name: "Voador Invertido", muscleGroup: "Costas", gif: "/Costas/voador-invertido.gif" },
  { id: 208, name: "Barra Fixa", muscleGroup: "Costas", gif: "/Costas/barra-livre-pegada-aberta.gif" },

  // --- PERNAS ---
  { id: 301, name: "Agachamento Livre", muscleGroup: "Pernas", gif: "/Pernas/agachamento.gif" },
  { id: 302, name: "Leg Press", muscleGroup: "Pernas", gif: "/Pernas/leg-press.gif" },
  { id: 303, name: "Cadeira Extensora", muscleGroup: "Pernas", gif: "/Pernas/cadeira-extensora.gif" },
  { id: 304, name: "Mesa Flexora", muscleGroup: "Pernas", gif: "/Pernas/mesa-flexora.gif" },
  { id: 305, name: "Afundo com Halteres", muscleGroup: "Pernas", gif: "/Pernas/afundo-com-halteres.gif" },
  { id: 306, name: "Stiff com Barra", muscleGroup: "Pernas", gif: "/Pernas/stiff-com-barra.gif" },
  { id: 307, name: "Agachamento Hack", muscleGroup: "Pernas", gif: "/Pernas/agachamento-na-maquina-hack.gif" },
  { id: 308, name: "Agachamento Búlgaro", muscleGroup: "Pernas", gif: "/Pernas/agachamento-bulgaro-com-halteres.gif" },

  // --- GLÚTEOS ---
  { id: 401, name: "Abdução de Quadril Cabo", muscleGroup: "Glúteos", gif: "/Gluteos/abducao-de-quadril-com-cabo.gif" },
  { id: 402, name: "Elevação Pélvica Barra", muscleGroup: "Glúteos", gif: "/Gluteos/elevacao-pelvica-com-barra.gif" },
  { id: 403, name: "Glúteo 4 Apoios", muscleGroup: "Glúteos", gif: "/Gluteos/gluteo-4-apoios.gif" },
  { id: 404, name: "Cadeira Abdutora", muscleGroup: "Glúteos", gif: "/Gluteos/agachamento-na-maquina-abdutora.gif" },
  { id: 405, name: "Elevação Pélvica Máquina", muscleGroup: "Glúteos", gif: "/Gluteos/elevacao-pelvica-maquina.gif" },
  { id: 406, name: "Agachamento Sumô", muscleGroup: "Glúteos", gif: "/Gluteos/sumo.gif" },
  { id: 407, name: "Abdução Lateral Caneleira", muscleGroup: "Glúteos", gif: "/Gluteos/abducao-lateral.gif" },
  { id: 408, name: "Coice na Polia", muscleGroup: "Glúteos", gif: "/Gluteos/coice-polia.gif" },

  // --- BÍCEPS ---
  { id: 501, name: "Rosca Direta Barra", muscleGroup: "Bíceps", gif: "/Biceps/rosca-direta-com-barra.gif" },
  { id: 502, name: "Rosca Alternada", muscleGroup: "Bíceps", gif: "/Biceps/rosca-unilateral-com-halteres.gif" },
  { id: 503, name: "Rosca Martelo", muscleGroup: "Bíceps", gif: "/Biceps/rosca-neutra-com-halteres.gif" },
  { id: 504, name: "Rosca Scott W", muscleGroup: "Bíceps", gif: "/Biceps/rosca-scott-com-barra-w.gif" },
  { id: 505, name: "Rosca Concentrada", muscleGroup: "Bíceps", gif: "/Biceps/rosca-concentrada.gif" },
  { id: 506, name: "Rosca no Cabo", muscleGroup: "Bíceps", gif: "/Biceps/rosca-no-cabo.gif" },
  { id: 507, name: "Rosca Inversa", muscleGroup: "Bíceps", gif: "/Biceps/rosca-inversa-com-barra-w.gif" },
  { id: 508, name: "Rosca Zottman", muscleGroup: "Bíceps", gif: "/Biceps/rosca-zottman.gif" },
  
  // --- TRÍCEPS ---
  { id: 601, name: "Tríceps Testa", muscleGroup: "Tríceps", gif: "/Triceps/triceps-testa-com-barra.gif" },
  { id: 602, name: "Tríceps Corda", muscleGroup: "Tríceps", gif: "/Triceps/triceps-pulley-corda.gif" },
  { id: 603, name: "Tríceps Francês", muscleGroup: "Tríceps", gif: "/Triceps/triceps-frances-com-halteres.gif" },
  { id: 604, name: "Mergulho no Banco", muscleGroup: "Tríceps", gif: "/Triceps/triceps-no-banco.gif" },
  { id: 605, name: "Tríceps Coice", muscleGroup: "Tríceps", gif: "/Triceps/triceps-coice-com-halteres.gif" },
  { id: 606, name: "Tríceps Pulley Barra", muscleGroup: "Tríceps", gif: "/Triceps/triceps-pulley-barra.gif" },
  { id: 607, name: "Supino Fechado", muscleGroup: "Tríceps", gif: "/Triceps/supino-fechado.gif" },
  { id: 608, name: "Paralelas (Mergulho)", muscleGroup: "Tríceps", gif: "/Triceps/mergulho-de-triceps.gif" },

  // --- OMBROS ---
  { id: 701, name: "Desenvolvimento Halteres", muscleGroup: "Ombros", gif: "/Ombros/desenvolvimento-com-halteres.gif" },
  { id: 702, name: "Elevação Lateral", muscleGroup: "Ombros", gif: "/Ombros/elevacao-lateral-de-bracos-com-halteres.gif" },
  { id: 703, name: "Elevação Frontal", muscleGroup: "Ombros", gif: "/Ombros/elevacao-frontal-com-halteres.gif" },
  { id: 704, name: "Crucifixo Inverso", muscleGroup: "Ombros", gif: "/Ombros/crucifixo-invertido-com-halteres.gif" },
  { id: 705, name: "Remada Alta no Cross", muscleGroup: "Ombros", gif: "/Ombros/remada-alta-no-cross.gif" },
  { id: 706, name: "Desenvolvimento Militar", muscleGroup: "Ombros", gif: "/Ombros/desenvolvimento-militar-com-barra.gif" },
  { id: 707, name: "Desenvolvimento Arnold", muscleGroup: "Ombros", gif: "/Ombros/desenvolvimento-arnold.gif" },
  { id: 708, name: "Elevação Unilateral Cabo", muscleGroup: "Ombros", gif: "/Ombros/elevacao-lateral-unilateral-com-cabo.gif" },
  
  // --- ANTEBRAÇO ---
  { id: 801, name: "Flexão de Punho Barra", muscleGroup: "Antebraço", gif: "/Antebraco/flexao-de-punho-com-barra.gif" },
  { id: 802, name: "Rosca Inversa Barra", muscleGroup: "Antebraço", gif: "/Antebraco/rosca-inversa-com-barra.gif" },
  { id: 803, name: "Flexão Punho Halteres", muscleGroup: "Antebraço", gif: "/Antebraco/flexao-de-punho-com-halteres.gif" },
  { id: 804, name: "Antebraço com Anilhas", muscleGroup: "Antebraço", gif: "/Antebraco/antebraco-com-anilhas.gif" },
  { id: 805, name: "Rolinho de Antebraço", muscleGroup: "Antebraço", gif: "/Antebraco/rolinho-de-antebraco.gif" },
  { id: 806, name: "Desvio Radial", muscleGroup: "Antebraço", gif: "/Antebraco/desvio-radial.gif" },
  { id: 807, name: "Hand Grip", muscleGroup: "Antebraço", gif: "/Antebraco/hand-grip.gif" },
  { id: 808, name: "Rosca Punho Reversa", muscleGroup: "Antebraço", gif: "/Antebraco/rosca-de-punho-reversa-com-barra.gif" },
]

export function ExerciseDetail() {
  const { id, workoutId, exerciseId } = useParams()
  const navigate = useNavigate()

  const [weight, setWeight] = useState<number | string>("")
  const [reps, setReps] = useState<number | string>("")
  const [series, setSeries] = useState<Serie[]>([])
  const [timer, setTimer] = useState<number | null>(null)
  const [progress, setProgress] = useState({ current: 1, total: 1 })
  const [exerciseInfo, setExerciseInfo] = useState<{ name: string; muscle: string, gif?: string } | null>(null)

  useEffect(() => {
    setSeries([])
    setTimer(null)
    setExerciseInfo(null)
    setWeight("")
    setReps("")

    const stored = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    const key = `${id}-${workoutId}-${exerciseId}`
    setSeries(stored[key] || [])

    const plans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const plan = plans.find((p: any) => String(p.id) === id)
    const workout = plan?.workouts.find((w: any) => String(w.id) === workoutId)

    if (workout?.exerciseList) {
      const index = workout.exerciseList.findIndex((ex: any) => String(ex.id) === exerciseId)
      if (index >= 0) {
        const current = workout.exerciseList[index]
        const masterEx = EXERCISES_MASTER.find(e => e.id === Number(current.id))
        
        setExerciseInfo({ 
            name: current.name, 
            muscle: current.muscleGroup,
            gif: masterEx?.gif || current.gif 
        })
        setProgress({ current: index + 1, total: workout.exerciseList.length })
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [id, workoutId, exerciseId])

  const saveHistory = (updated: Serie[]) => {
    const stored = JSON.parse(localStorage.getItem("exerciseHistory") || "{}")
    const key = `${id}-${workoutId}-${exerciseId}`
    stored[key] = updated
    localStorage.setItem("exerciseHistory", JSON.stringify(stored))
  }

  const handleAddSerie = () => {
    if (!weight || !reps) return alert("Preencha peso e repetições!")
    const newSerie: Serie = {
      weight: Number(weight),
      reps: Number(reps),
      timestamp: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
    }
    const updated = [newSerie, ...series]
    setSeries(updated)
    saveHistory(updated)
    startRestTimer()
  }

  const handleDeleteSerie = (indexToDelete: number) => {
    const updated = series.filter((_, i) => i !== indexToDelete)
    setSeries(updated)
    saveHistory(updated)
  }

  const startRestTimer = (duration: number = 60) => {
    setTimer(duration)
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (!prev || prev <= 1) {
          clearInterval(interval)
          return null
        }
        return prev - 1
      })
    }, 1000)
  }

  const handleNextExercise = () => {
    const plans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const plan = plans.find((p: any) => String(p.id) === id)
    const workout = plan?.workouts.find((w: any) => String(w.id) === workoutId)
    const index = workout?.exerciseList.findIndex((ex: any) => String(ex.id) === exerciseId)
    const next = workout?.exerciseList[index + 1]
    
    if (next) {
      navigate(`/workout/${id}/workout/${workoutId}/exercise/${next.id}`)
    } else {
      navigate("/workout/finished")
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-4 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200">
        <button
          onClick={() => navigate(`/workout/${id}/workout/${workoutId}`)}
          className="text-slate-600 hover:text-lime-600 p-2 -ml-2 rounded-full hover:bg-slate-100 transition"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex flex-col items-center">
             <h1 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
               Exercício {progress.current} / {progress.total}
             </h1>
             <div className="h-1 bg-slate-200 rounded-full mt-1 w-20 overflow-hidden">
                <div 
                   className="h-full bg-lime-500 transition-all duration-500 ease-out" 
                   style={{ width: `${(progress.current / progress.total) * 100}%` }}
                />
             </div>
        </div>
        <div className="w-8" />
      </header>

      {/* Conteúdo */}
      <main className="flex-grow p-4 pb-4 max-w-lg mx-auto w-full">
        
        {/* Visualização (GIF) */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
            <div className="w-full h-48 bg-white relative flex items-center justify-center p-2">
                {exerciseInfo?.gif ? (
                    <img
                        src={exerciseInfo.gif}
                        alt={exerciseInfo.name}
                        className="h-full object-contain"
                        onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                            ((e.target as HTMLImageElement).nextSibling as HTMLElement).style.display = 'flex';
                        }}
                    />
                ) : null}
                
                {/* Fallback caso a imagem não carregue */}
                <div className={`absolute inset-0 flex flex-col items-center justify-center text-slate-300 ${exerciseInfo?.gif ? 'hidden' : 'flex'}`}>
                    <Dumbbell size={40} className="mb-2 opacity-50" />
                    <span className="text-xs font-medium">Sem imagem</span>
                </div>
            </div>
            
            <div className="px-4 py-3 border-t border-slate-100 text-center bg-slate-50/50">
                <h2 className="text-lg font-bold text-slate-800 leading-tight">
                    {exerciseInfo?.name || "Carregando..."}
                </h2>
            </div>
        </div>

        {/* INPUTS E TIMER */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm mb-6">
            <div className="flex items-end gap-3 mb-4">
                {/* Peso */}
                <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Carga (kg)</label>
                    <input
                    type="number"
                    placeholder="0"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl text-center text-xl font-bold text-slate-800 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-all"
                    />
                </div>

                {/* Timer Pequeno no meio */}
                <div className="pb-1 w-16 flex justify-center">
                    {timer ? (
                        <div className="flex flex-col items-center animate-pulse">
                            <span className="text-xl font-black text-lime-600 font-mono leading-none">{timer}</span>
                            <span className="text-[9px] text-lime-600 font-bold uppercase">seg</span>
                        </div>
                    ) : (
                        <Clock className="text-slate-300" size={20} />
                    )}
                </div>

                {/* Reps */}
                <div className="flex-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase mb-1 block">Repetições</label>
                    <input
                    type="number"
                    placeholder="0"
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl text-center text-xl font-bold text-slate-800 focus:ring-2 focus:ring-lime-500 focus:border-lime-500 outline-none transition-all"
                    />
                </div>
            </div>

            {/* BOTÃO GRANDE DE ADICIONAR (Agora menor e mais limpo) */}
            <Button
                onClick={handleAddSerie}
                className="w-full h-11 bg-lime-600 hover:bg-lime-500 text-white font-semibold text-sm rounded-xl shadow-md shadow-lime-600/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
                <Plus size={18} strokeWidth={2.5} /> Adicionar série
            </Button>
        </div>

        {/* Histórico Compacto */}
        {series.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-slate-400 uppercase ml-1">Histórico de Hoje</h3>
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
              {series.map((s, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center px-4 py-3 border-b border-slate-100 last:border-0"
                >
                  <div className="flex items-center gap-3">
                     <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center font-bold text-xs">
                        {series.length - i}
                     </span>
                     <div className="flex items-baseline gap-1">
                        <span className="font-bold text-slate-800 text-lg">{s.weight}</span>
                        <span className="text-xs text-slate-400">kg</span>
                     </div>
                     <span className="text-slate-300 text-xs">×</span>
                     <div className="flex items-baseline gap-1">
                        <span className="font-bold text-slate-800 text-lg">{s.reps}</span>
                        <span className="text-xs text-slate-400">reps</span>
                     </div>
                  </div>
                  
                  <button 
                    onClick={() => handleDeleteSerie(i)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Botão Próximo (Final da Lista) */}
        <div className="mt-8">
             <Button
              onClick={handleNextExercise}
              variant="outline"
              className="w-full h-12 border-2 border-slate-200 hover:border-slate-800 hover:bg-slate-800 hover:text-white text-slate-600 font-bold rounded-xl transition-all flex items-center justify-center gap-2"
            >
              {progress.current === progress.total ? "FINALIZAR TREINO" : "PRÓXIMO EXERCÍCIO"} <ArrowRight size={18} />
            </Button>
        </div>

      </main>
    </div>
  )
}