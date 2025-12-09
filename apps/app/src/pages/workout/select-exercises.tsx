import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { Button } from "../../components/ui/button" // Ajuste o caminho se necessário
import { ChevronLeft, Check, ChevronDown, ChevronUp, Dumbbell } from "lucide-react"

interface Exercise {
  id: number
  name: string
  muscleGroup: string
  gif: string
}

interface Workout {
  id: number
  name: string
  exercises: number
  exerciseList?: Exercise[]
}

interface WorkoutPlan {
  id: number
  name: string
  createdAt: string
  workouts: Workout[]
}

// MANTIVE SUA LISTA DE EXERCÍCIOS INTACTA
const EXERCISES: Exercise[] = [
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

export function SelectExercises() {
  const { id, workoutId } = useParams() 
  const navigate = useNavigate()
  
  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null)
  const [selectedExercises, setSelectedExercises] = useState<number[]>([])
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const found = stored.find((p: WorkoutPlan) => String(p.id) === id)
    setPlan(found || null)

    if (found && found.workouts.length > 0) {
      // --- CORREÇÃO PRINCIPAL AQUI ---
      let targetWorkout;
      
      // 1. Tenta achar pelo ID da URL
      if (workoutId) {
          targetWorkout = found.workouts.find((w: Workout) => String(w.id) === workoutId)
      } 
      
      // 2. Se não achou (ou não veio na URL), pega o primeiro treino da lista como fallback
      if (!targetWorkout) {
          targetWorkout = found.workouts[0];
      }
      
      if (targetWorkout) {
          setSelectedWorkout(targetWorkout)
          setSelectedExercises(targetWorkout.exerciseList?.map((e: Exercise) => e.id) || [])
      }
    }
  }, [id, workoutId])

  const toggleGroup = (group: string) => {
    if (expandedGroup === group) {
      setExpandedGroup(null)
    } else {
      setExpandedGroup(group)
    }
  }

  const toggleExercise = (exerciseId: number) => {
    setSelectedExercises((prev) =>
      prev.includes(exerciseId)
        ? prev.filter((id) => id !== exerciseId)
        : [...prev, exerciseId]
    )
  }

  const handleSave = () => {
    if (!plan || !selectedWorkout) return

    const updatedExercises = EXERCISES.filter((e) =>
      selectedExercises.includes(e.id)
    )

    const updatedWorkout = {
      ...selectedWorkout,
      exercises: updatedExercises.length,
      exerciseList: updatedExercises,
    }

    const updatedWorkouts = plan.workouts.map((w) =>
      w.id === selectedWorkout.id ? updatedWorkout : w
    )

    const updatedPlan = { ...plan, workouts: updatedWorkouts }

    const allPlans = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const newList = allPlans.map((p: WorkoutPlan) =>
      p.id === plan.id ? updatedPlan : p
    )
    localStorage.setItem("workoutPlans", JSON.stringify(newList))

    // Volta para a página do plano
    navigate(`/workout/${plan.id}`)
  }

  if (!plan || !selectedWorkout) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-600">
         {/* Adicionei um indicador visual para saber que está carregando */}
         <div className="animate-pulse flex flex-col items-center">
            <Dumbbell className="w-10 h-10 mb-2 opacity-50" />
            <p>Carregando treino...</p>
         </div>
      </div>
    )
  }

  const grouped = EXERCISES.reduce((acc: Record<string, Exercise[]>, ex: Exercise) => {
    if (!acc[ex.muscleGroup]) acc[ex.muscleGroup] = []
    acc[ex.muscleGroup].push(ex)
    return acc
  }, {})

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-4 py-4 bg-white shadow-sm border-b border-slate-200">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-slate-900 truncate">
          {selectedWorkout.name}
        </h1>
        <div className="w-8" />
      </header>

      {/* Lista Principal */}
      <main className="flex-grow p-4 pb-48 max-w-3xl mx-auto w-full space-y-3">
        {Object.keys(grouped).map((group) => {
            const isOpen = expandedGroup === group;
            const selectedCountInGroup = grouped[group].filter(ex => selectedExercises.includes(ex.id)).length;

            return (
              <div key={group} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                
                {/* Botão do Acordeão */}
                <button 
                  onClick={() => toggleGroup(group)}
                  className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-800 text-lg">{group}</span>
                    {selectedCountInGroup > 0 && (
                        <span className="bg-lime-100 text-lime-700 text-xs font-bold px-2 py-0.5 rounded-full">
                            {selectedCountInGroup}
                        </span>
                    )}
                  </div>
                  {isOpen ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>

                {/* Área Expansível */}
                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/50">
                    {grouped[group].map((ex) => {
                      const isSelected = selectedExercises.includes(ex.id);
                      return (
                        <div 
                          key={ex.id}
                          onClick={() => toggleExercise(ex.id)}
                          className={`flex items-center p-3 cursor-pointer transition-colors border-b last:border-0 border-slate-100 ${
                            isSelected ? "bg-lime-50" : "hover:bg-white"
                          }`}
                        >
                          <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex-shrink-0 overflow-hidden flex items-center justify-center mr-4 relative">
                             <img 
                                src={ex.gif} 
                                alt={ex.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    (e.target as HTMLImageElement).style.opacity = '0';
                                    ((e.target as HTMLImageElement).nextSibling as HTMLElement).style.opacity = '1';
                                }}
                             />
                             <div className="absolute inset-0 flex items-center justify-center text-slate-300 opacity-0 transition-opacity pointer-events-none">
                                <Dumbbell size={20} />
                             </div>
                          </div>

                          <div className="flex-grow pr-2">
                            <span className={`font-medium text-sm sm:text-base ${isSelected ? "text-lime-800" : "text-slate-700"}`}>
                                {ex.name}
                            </span>
                          </div>

                          <div className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center transition-all ${
                              isSelected ? "bg-lime-500 border-lime-500" : "border-slate-300 bg-white"
                          }`}>
                              {isSelected && <Check size={14} className="text-white" />}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
        })}
      </main>

      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-30">
        <div className="max-w-3xl mx-auto flex gap-4 items-center">
            <div className="text-sm text-slate-500 hidden sm:block">
                {selectedExercises.length} exercícios
            </div>
            <Button
                onClick={handleSave}
                disabled={selectedExercises.length === 0}
                className="w-full bg-lime-600 hover:bg-lime-500 text-white font-bold h-12 rounded-xl shadow-lg shadow-lime-600/20 active:scale-95 transition-transform"
            >
                Salvar Treino ({selectedExercises.length})
            </Button>
        </div>
      </div>
    </div>
  )
}