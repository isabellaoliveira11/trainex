import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import { Button } from "../../components/ui/button"
import { Card } from "../../components/ui/card"
import { ChevronLeft, Check } from "lucide-react"

interface Exercise {
  id: number
  name: string
  muscleGroup: string
  gifUrl: string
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

// ✅ proxy pra destravar o CORS dos GIFs
const withProxy = (url: string) => `https://images.weserv.nl/?url=${encodeURIComponent(url)}`

// ✅ componente com Lazy Loading
function LazyImage({ src, alt }: { src: string; alt: string }) {
  const imgRef = useRef<HTMLImageElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
            observer.disconnect()
          }
        })
      },
      { threshold: 0.2 }
    )

    if (imgRef.current) observer.observe(imgRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <img
      ref={imgRef}
      src={
        visible
          ? withProxy(src)
          : "https://placehold.co/48x48/eee/aaa?text=..."
      }
      alt={alt}
      onError={(e) =>
        (e.currentTarget.src =
          "https://placehold.co/48x48/eee/aaa?text=GIF")
      }
      className="w-12 h-12 object-cover rounded-md border border-slate-200 transition-opacity duration-300"
    />
  )
}

const EXERCISES: Exercise[] = [
  { id: 1, name: "Supino Reto", muscleGroup: "Peito", gifUrl: "https://musclewiki.com/media/uploads/barbell-bench-press-male.gif" },
  { id: 2, name: "Supino Inclinado", muscleGroup: "Peito", gifUrl: "https://musclewiki.com/media/uploads/incline-bench-press-male.gif" },
  { id: 3, name: "Crucifixo com Halteres", muscleGroup: "Peito", gifUrl: "https://musclewiki.com/media/uploads/dumbbell-fly-male.gif" },
  { id: 4, name: "Flexão de Braços", muscleGroup: "Peito", gifUrl: "https://musclewiki.com/media/uploads/pushup-male.gif" },
  { id: 5, name: "Crossover no Cabo", muscleGroup: "Peito", gifUrl: "https://workoutlabs.com/training/animations/cable-crossover-m.gif" },
  { id: 6, name: "Puxada Frontal", muscleGroup: "Costas", gifUrl: "https://musclewiki.com/media/uploads/lat-pulldown-male.gif" },
  { id: 7, name: "Remada Curvada", muscleGroup: "Costas", gifUrl: "https://musclewiki.com/media/uploads/barbell-bent-over-row-male.gif" },
  { id: 8, name: "Puxada Alta Triângulo", muscleGroup: "Costas", gifUrl: "https://musclewiki.com/media/uploads/close-grip-lat-pulldown-male.gif" },
  { id: 9, name: "Remada Unilateral", muscleGroup: "Costas", gifUrl: "https://musclewiki.com/media/uploads/one-arm-dumbbell-row-male.gif" },
  { id: 10, name: "Levantamento Terra", muscleGroup: "Costas", gifUrl: "https://musclewiki.com/media/uploads/deadlift-male.gif" },
  { id: 11, name: "Agachamento Livre", muscleGroup: "Pernas", gifUrl: "https://musclewiki.com/media/uploads/barbell-squat-male.gif" },
  { id: 12, name: "Cadeira Extensora", muscleGroup: "Pernas", gifUrl: "https://musclewiki.com/media/uploads/leg-extension-machine.gif" },
  { id: 13, name: "Leg Press", muscleGroup: "Pernas", gifUrl: "https://musclewiki.com/media/uploads/leg-press-machine.gif" },
  { id: 14, name: "Afundo com Halteres", muscleGroup: "Pernas", gifUrl: "https://musclewiki.com/media/uploads/dumbbell-lunge-male.gif" },
  { id: 15, name: "Cadeira Flexora", muscleGroup: "Pernas", gifUrl: "https://musclewiki.com/media/uploads/seated-leg-curl.gif" },
  { id: 16, name: "Elevação Pélvica", muscleGroup: "Glúteos", gifUrl: "https://musclewiki.com/media/uploads/hip-thrust-male.gif" },
  { id: 17, name: "Glúteo no Cabo", muscleGroup: "Glúteos", gifUrl: "https://musclewiki.com/media/uploads/cable-glute-kickback-male.gif" },
  { id: 18, name: "Stiff", muscleGroup: "Glúteos", gifUrl: "https://musclewiki.com/media/uploads/romanian-deadlift-male.gif" },
  { id: 19, name: "Cadeira Abdutora", muscleGroup: "Glúteos", gifUrl: "https://musclewiki.com/media/uploads/hip-abduction-machine.gif" },
  { id: 20, name: "Step-up no Banco", muscleGroup: "Glúteos", gifUrl: "https://musclewiki.com/media/uploads/dumbbell-step-up-male.gif" },
  { id: 21, name: "Rosca Direta", muscleGroup: "Bíceps", gifUrl: "https://musclewiki.com/media/uploads/barbell-curl-male.gif" },
  { id: 22, name: "Rosca Alternada", muscleGroup: "Bíceps", gifUrl: "https://musclewiki.com/media/uploads/alternating-dumbbell-curl-male.gif" },
  { id: 23, name: "Rosca Concentrada", muscleGroup: "Bíceps", gifUrl: "https://musclewiki.com/media/uploads/concentration-curl-male.gif" },
  { id: 24, name: "Rosca no Banco Scott", muscleGroup: "Bíceps", gifUrl: "https://musclewiki.com/media/uploads/preacher-curl-male.gif" },
  { id: 25, name: "Rosca Martelo", muscleGroup: "Bíceps", gifUrl: "https://musclewiki.com/media/uploads/hammer-curl-male.gif" },
  { id: 26, name: "Tríceps Testa", muscleGroup: "Tríceps", gifUrl: "https://musclewiki.com/media/uploads/lying-triceps-extension-male.gif" },
  { id: 27, name: "Tríceps Corda", muscleGroup: "Tríceps", gifUrl: "https://musclewiki.com/media/uploads/triceps-pushdown-male.gif" },
  { id: 28, name: "Tríceps Banco", muscleGroup: "Tríceps", gifUrl: "https://musclewiki.com/media/uploads/bench-dips-male.gif" },
  { id: 29, name: "Tríceps Francês", muscleGroup: "Tríceps", gifUrl: "https://musclewiki.com/media/uploads/dumbbell-overhead-triceps-extension-male.gif" },
  { id: 30, name: "Tríceps Kickback", muscleGroup: "Tríceps", gifUrl: "https://musclewiki.com/media/uploads/dumbbell-kickback-male.gif" },
  { id: 31, name: "Desenvolvimento com Halteres", muscleGroup: "Ombros", gifUrl: "https://musclewiki.com/media/uploads/dumbbell-shoulder-press-male.gif" },

  { id: 32, name: "Elevação Lateral", muscleGroup: "Ombros", gifUrl: "https://musclewiki.com/media/uploads/lateral-raise-male.gif" },
  { id: 33, name: "Elevação Frontal", muscleGroup: "Ombros", gifUrl: "https://musclewiki.com/media/uploads/front-raise-male.gif" },
  { id: 34, name: "Remada Alta", muscleGroup: "Ombros", gifUrl: "https://musclewiki.com/media/uploads/upright-row-male.gif" },

{ id: 35, name: "Rosca Alternada com Giro", muscleGroup: "Bíceps", gifUrl: "/assets/gifs/biceps/rosca-alternada-com-giro.gif" },
{ id: 36, name: "Rosca Direta no Banco Scott", muscleGroup: "Bíceps", gifUrl: "/assets/gifs/biceps/rosca-direta-no-banco-scort.gif" },
{ id: 37, name: "Rosca Alternada Sentado", muscleGroup: "Bíceps", gifUrl: "/assets/gifs/biceps/gifsrosca-alternada-com-halteres-sentado.gif" },


  { id: 38, name: "Elevação de Pernas", muscleGroup: "Abdômen", gifUrl: "https://musclewiki.com/media/uploads/hanging-leg-raise-male.gif" },
  { id: 39, name: "Abdominal Bicicleta", muscleGroup: "Abdômen", gifUrl: "https://musclewiki.com/media/uploads/bicycle-crunch-male.gif" },
  { id: 40, name: "Abdominal Oblíquo no Cabo", muscleGroup: "Abdômen", gifUrl: "https://musclewiki.com/media/uploads/woodchopper-male.gif" },
]

export function SelectExercises() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null)
  const [selectedExercises, setSelectedExercises] = useState<number[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("workoutPlans") || "[]")
    const found = stored.find((p: WorkoutPlan) => String(p.id) === id)
    setPlan(found || null)

    if (found && found.workouts.length > 0) {
      const lastWorkout = found.workouts[found.workouts.length - 1]
      setSelectedWorkout(lastWorkout)
      setSelectedExercises(lastWorkout.exerciseList?.map((e: Exercise) => e.id) || [])
    }
  }, [id])

  const toggleExercise = (exerciseId: number) => {
    setSelectedExercises((prev) =>
      prev.includes(exerciseId)
        ? prev.filter((id) => id !== exerciseId)
        : [...prev, exerciseId]
    )
  }

  const handleSave = () => {
    if (!plan || !selectedWorkout) return
    const updatedExercises = EXERCISES.filter((e) => selectedExercises.includes(e.id))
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
    navigate(`/workout/${plan.id}`)
  }

  const grouped = EXERCISES.reduce((acc: Record<string, Exercise[]>, ex: Exercise) => {
    if (!acc[ex.muscleGroup]) acc[ex.muscleGroup] = []
    acc[ex.muscleGroup].push(ex)
    return acc
  }, {})

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-white to-slate-100">
      <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white/80 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="text-slate-600 hover:text-lime-600 transition">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-semibold text-slate-900">{selectedWorkout?.name || "Treino"}</h1>
        <div className="w-6" />
      </header>

      <main className="flex-grow p-6 pb-28">
        {Object.keys(grouped).map((group) => (
          <div key={group} className="mb-8">
            <h3 className="text-md font-bold text-lime-700 mb-3">{group}</h3>
            <div className="space-y-3">
              {grouped[group].map((ex) => (
                <Card
                  key={ex.id}
                  onClick={() => toggleExercise(ex.id)}
                  className={`flex items-center justify-between p-4 border cursor-pointer transition rounded-xl ${
                    selectedExercises.includes(ex.id)
                      ? "border-lime-500 bg-lime-50 shadow-sm"
                      : "border-slate-200 hover:border-lime-300"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <LazyImage src={ex.gifUrl} alt={ex.name} />
                    <div>
                      <p className="font-semibold text-slate-800">{ex.name}</p>
                      <p className="text-xs text-slate-500">{ex.muscleGroup}</p>
                    </div>
                  </div>
                  {selectedExercises.includes(ex.id) && <Check size={20} className="text-lime-600" />}
                </Card>
              ))}
            </div>
          </div>
        ))}
        <Button
          onClick={handleSave}
          disabled={selectedExercises.length === 0}
          className="mt-8 w-full bg-lime-600 hover:bg-lime-500 text-white rounded-xl font-semibold py-5"
        >
          Salvar Exercícios
        </Button>
      </main>
    </div>
  )
}
