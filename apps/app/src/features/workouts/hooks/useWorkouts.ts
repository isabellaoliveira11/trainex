import { useEffect, useState } from "react"
import { supabase } from "../../../lib/supabaseClient"
import type { WorkoutPlan, Workout } from "../types"

export function useWorkouts(planId: string | undefined) {
  const [plan, setPlan] = useState<WorkoutPlan | null>(null)
  const [workouts, setWorkouts] = useState<Workout[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>("")

  // ------------------------------------------------------
  // 1) BUSCAR PLANO + TREINOS NO SUPABASE
  // ------------------------------------------------------
  const fetchData = async () => {
    if (!planId) return

    setLoading(true)

    try {
      // Buscar plano
      const { data: planData, error: planErr } = await supabase
        .from("workout_plans")
        .select("*")
        .eq("id", planId)
        .single()

      if (planErr) throw planErr
      setPlan(planData)

      // Buscar treinos
      const { data: workoutsData, error: workoutsErr } = await supabase
        .from("workouts")
        .select("*")
        .eq("plan_id", planId)
        .order("order_number", { ascending: true })

      if (workoutsErr) throw workoutsErr
      setWorkouts(workoutsData || [])
    } catch (err: any) {
      console.error(err)
      setError("Erro ao carregar plano.")
    }

    setLoading(false)
  }

  // Carregar ao montar
  useEffect(() => {
    fetchData()
  }, [planId])

  // ------------------------------------------------------
  // 2) SALVAR TREINO (update lista completa)
  // ------------------------------------------------------
  const saveWorkouts = async (list: Workout[]) => {
    setWorkouts(list)
  }

  // ------------------------------------------------------
  // 3) DELETAR TREINO
  // ------------------------------------------------------
  const deleteWorkout = async (workoutId: string) => {
    await supabase.from("workouts").delete().eq("id", workoutId)
    setWorkouts((prev) => prev.filter((w) => w.id !== workoutId))
  }

  return {
    loading,
    error,
    plan,
    workouts,
    saveWorkouts,
    deleteWorkout,
    reload: fetchData
  }
}
