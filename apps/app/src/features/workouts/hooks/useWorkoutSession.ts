import { useEffect, useState, useCallback } from "react"
import { supabase } from "../../../lib/supabaseClient"

export function useWorkoutSession(workoutId: string) {
  const [session, setSession] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  // ----------------------------------------------------
  // 1) CARREGAR SESSÃO EXISTENTE (se houver)
  // ----------------------------------------------------
  const loadSession = useCallback(async () => {
    setLoading(true)

    const { data, error } = await supabase
      .from("workout_sessions")
      .select("*")
      .eq("workout_id", workoutId)
      .is("ended_at", null)
      .maybeSingle()

    if (data) {
      setSession(data)
    }

    setLoading(false)
  }, [workoutId])

  useEffect(() => {
    loadSession()
  }, [loadSession])

  // ----------------------------------------------------
  // 2) INICIAR SESSÃO
  // ----------------------------------------------------
  const startSession = async () => {
    // já existe sessão ativa → não recria
    if (session?.id) return session

    const now = new Date().toISOString()

    const { data, error } = await supabase
      .from("workout_sessions")
      .insert({
        workout_id: workoutId,
        started_at: now,
        ended_at: null,
      })
      .select()
      .single()

    if (error) throw error

    setSession(data)
    return data
  }

  // ----------------------------------------------------
  // 3) FINALIZAR SESSÃO
  // ----------------------------------------------------
  const finishSession = async () => {
    if (!session?.id) return null

    const end = new Date()
    const endISO = end.toISOString()

    const started = new Date(session.started_at)
    const diffSec = Math.floor((end.getTime() - started.getTime()) / 1000)

    const { data, error } = await supabase
      .from("workout_sessions")
      .update({
        ended_at: endISO,
        elapsed_seconds: diffSec,
      })
      .eq("id", session.id)
      .select()
      .single()

    if (error) throw error

    setSession(data)
    return data
  }

  // ----------------------------------------------------
  // 4) ADICIONAR SÉRIE (SET)
  // ----------------------------------------------------
  const addSet = async (exerciseId: string, reps: number, weight: number) => {
    if (!session?.id) return

    await supabase.from("set_logs").insert({
      session_id: session.id,
      exercise_id: exerciseId,
      reps,
      weight_kg: weight,
      logged_at: new Date().toISOString(),
    })
  }

  // ----------------------------------------------------
  // 5) BUSCAR SÉRIES DO EXERCÍCIO
  // ----------------------------------------------------
  const getSets = async (exerciseId: string) => {
    if (!session?.id) return []

    const { data, error } = await supabase
      .from("set_logs")
      .select("*")
      .eq("session_id", session.id)
      .eq("exercise_id", exerciseId)
      .order("logged_at", { ascending: true })

    return data || []
  }

  // ----------------------------------------------------
  // 6) FORMATAÇÃO DO TEMPO PARA exibição (00:12:42)
  // ----------------------------------------------------
  const formatElapsed = () => {
    if (!session?.started_at) return "00:00"

    const end = session.ended_at
      ? new Date(session.ended_at)
      : new Date()

    const start = new Date(session.started_at)
    const sec = Math.floor((end.getTime() - start.getTime()) / 1000)

    const h = Math.floor(sec / 3600)
    const m = Math.floor((sec % 3600) / 60)
    const s = sec % 60

    return [
      h.toString().padStart(2, "0"),
      m.toString().padStart(2, "0"),
      s.toString().padStart(2, "0"),
    ].join(":")
  }

  return {
    loading,

    session,
    sessionId: session?.id || null,
    startedAt: session?.started_at || null,
    endedAt: session?.ended_at || null,

    startSession,
    finishSession,
    addSet,
    getSets,

    formatElapsed,
    reloadSession: loadSession,
  }
}
