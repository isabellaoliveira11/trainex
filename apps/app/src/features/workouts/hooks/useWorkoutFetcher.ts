import { useEffect, useState } from "react"
import { supabase } from "../../../lib/supabaseClient"
import type { Workout } from "../types"

export function useWorkoutFetcher(planId: string, workoutId: string) {
  const [workout, setWorkout] = useState<Workout | null>(null)
  const [exercises, setExercises] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const load = async () => {
    try {
      setLoading(true)
      setError("")

      // 1) Buscar treino
      const { data: workoutData, error: wError } = await supabase
        .from("workouts")
        .select("*")
        .eq("id", workoutId)
        .eq("plan_id", planId)
        .single()

      if (wError || !workoutData) {
        setError("Treino não encontrado.")
        return
      }

      setWorkout(workoutData)

      // 2) Buscar exercícios do treino
      const { data: exerciseData, error: eError } = await supabase
        .from("workout_exercises")
        .select(`
          id,
          exercise_id,
          order_number,
          exercise:exercises(*)
        `)
        .eq("workout_id", workoutId)
        .order("order_number", { ascending: true })

      if (eError) {
        setError("Erro ao carregar exercícios.")
        return
      }

      const mapped = exerciseData.map((row) => {
        const ex = Array.isArray(row.exercise) ? row.exercise[0] : row.exercise

        return {
          id: row.id,
          exercise_id: row.exercise_id,
          name: ex?.name || "",
          muscle_group: ex?.muscle_group || "",
          video_url: ex?.video_url || "",
          gif_url: ex?.gif_url || "",
          order_number: row.order_number,
        }
      })

      setExercises(mapped)

    } catch (err) {
      console.error(err)
      setError("Erro inesperado ao carregar treino.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [planId, workoutId])

  return {
    workout,
    exercises,
    loading,
    error,
    reload: load,
  }
}
