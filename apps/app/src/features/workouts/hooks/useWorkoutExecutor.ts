import { useEffect, useState } from "react"
import { supabase } from "../../../lib/supabaseClient"
import type { WorkoutExercise } from "../types"

export function useWorkoutExecutor(workoutId: string, userId: string) {
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [logs, setLogs] = useState<Record<string, number>>({})

  // ------------------------------------------------------
  //  1) Buscar sessão ativa ou criar uma nova
  // ------------------------------------------------------
  const startSession = async () => {
    const { data: existing } = await supabase
      .from("workout_sessions")
      .select("*")
      .eq("workout_id", workoutId)
      .eq("user_id", userId)
      .is("ended_at", null)
      .maybeSingle()

    if (existing) {
      setSessionId(existing.id)
      return existing.id
    }

    const { data, error } = await supabase
      .from("workout_sessions")
      .insert([
        {
          workout_id: workoutId,
          user_id: userId,
          started_at: new Date().toISOString(),
        },
      ])
      .select()
      .single()

    if (error) throw error

    setSessionId(data.id)
    return data.id
  }

  // ------------------------------------------------------
  //  2) Finalizar sessão
  // ------------------------------------------------------
  const finishSession = async () => {
    if (!sessionId) return

    await supabase
      .from("workout_sessions")
      .update({ ended_at: new Date().toISOString() })
      .eq("id", sessionId)

    setSessionId(null)
  }

  // ------------------------------------------------------
  //  3) Registrar conclusão do exercício (set_logs)
  // ------------------------------------------------------
  const completeExercise = async (exerciseId: string) => {
    if (!sessionId) return

    await supabase.from("set_logs").insert([
      {
        session_id: sessionId,
        exercise_id: exerciseId,
        reps: 1,
        weight_kg: 0,
      },
    ])

    await fetchLogs()
  }

  // ------------------------------------------------------
  //  4) Buscar progresso (quantos sets foram registrados)
  // ------------------------------------------------------
  const fetchLogs = async () => {
    const { data } = await supabase
      .from("set_logs")
      .select("exercise_id")
      .eq("session_id", sessionId)

    const grouped: Record<string, number> = {}

    data?.forEach((log) => {
      grouped[log.exercise_id] = (grouped[log.exercise_id] || 0) + 1
    })

    setLogs(grouped)
  }

  // ------------------------------------------------------
  //  5) Saber se um exercício foi concluído
  // ------------------------------------------------------
  const isCompleted = (exerciseId: string) => {
    return logs[exerciseId] > 0
  }

  const countCompleted = (exerciseList: WorkoutExercise[]) => {
    return exerciseList.filter((ex) => isCompleted(ex.exercise_id)).length
  }

  const progressPercentage = (exerciseList: WorkoutExercise[]) => {
    if (!exerciseList.length) return 0
    const done = countCompleted(exerciseList)
    return Math.round((done / exerciseList.length) * 100)
  }

  // ------------------------------------------------------
  // CARREGAR LOGS QUANDO A SESSÃO EXISTIR
  // ------------------------------------------------------
  useEffect(() => {
    if (sessionId) fetchLogs()
  }, [sessionId])

  return {
    loading,
    sessionId,
    startSession,
    finishSession,
    completeExercise,
    isCompleted,
    countCompleted,
    progressPercentage,
  }
}
