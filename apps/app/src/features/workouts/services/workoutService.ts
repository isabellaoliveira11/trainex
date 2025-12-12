import { supabase } from "../../../lib/supabaseClient";
import { 
  WorkoutPlan, 
  WorkoutPlanDetails, 
  Workout, 
  Exercise
} from "../types";

// --- Helper para identificar semanas únicas 
const getWeekIdentifier = (date: Date) => {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  d.setUTCDate(d.getUTCDate() + 4 - (d.getUTCDay() || 7));
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const weekNo = Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}-${weekNo}`;
};

export const workoutService = {
  // ==========================================
  // 1. FUNÇÕES DE PLANOS (Fichas)
  // ==========================================

  async getPlans() {
    const { data, error } = await supabase.from("workout_plans").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return data as WorkoutPlan[];
  },

  async createPlan(name: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Usuário não autenticado");
    const { data, error } = await supabase.from("workout_plans").insert([{ name, user_id: user.id }]).select().single();
    if (error) throw error;
    return data as WorkoutPlan;
  },

  async deletePlan(id: string) {
    const { error } = await supabase.from("workout_plans").delete().eq("id", id);
    if (error) throw error;
  },

  // ==========================================
  // 2. FUNÇÕES DE TREINOS (A, B, C...)
  // ==========================================

  async getPlanDetails(planId: string) {
    const { data, error } = await supabase.from("workout_plans").select(`*, workouts (id, name, created_at, workout_exercises (count))`).eq("id", planId).single();
    if (error) throw error;
    if (data.workouts) { data.workouts.sort((a: any, b: any) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()); }
    return data as WorkoutPlanDetails;
  },

  async createWorkout(planId: string, name: string) {
    const { data, error } = await supabase.from("workouts").insert([{ plan_id: planId, name }]).select().single();
    if (error) throw error;
    return data as Workout;
  },

  async deleteWorkout(workoutId: string) {
    const { error } = await supabase.from("workouts").delete().eq("id", workoutId);
    if (error) throw error;
  },

  // ==========================================
  // 3. FUNÇÕES DE EXERCÍCIOS (Montagem)
  // ==========================================

  async getExercisesLibrary() {
    const { data, error } = await supabase.from("exercises").select("*").order("name", { ascending: true }); 
    if (error) throw error;
    return data as Exercise[];
  },

  async saveWorkoutExercises(workoutId: string, exerciseIds: string[]) {
    const { error: deleteError } = await supabase.from("workout_exercises").delete().eq("workout_id", workoutId);
    if (deleteError) throw deleteError;
    if (exerciseIds.length === 0) return;
    const rowsToInsert = exerciseIds.map((exId, index) => ({ workout_id: workoutId, exercise_id: exId, order_number: index + 1, sets: 3, reps: "10-12" }));
    const { error: insertError } = await supabase.from("workout_exercises").insert(rowsToInsert);
    if (insertError) throw insertError;
  },

  async getWorkoutExercises(workoutId: string) {
    const { data, error } = await supabase.from("workout_exercises").select("exercise_id").eq("workout_id", workoutId);
    if (error) throw error;
    return data.map(row => row.exercise_id);
  },

  // ==========================================
  // 4. FUNÇÕES DE SESSÃO (Execução / Play)
  // ==========================================

  async getWorkoutSessionDetails(workoutId: string) {
    const { data, error } = await supabase.from("workout_exercises").select(`id, sets, reps, order_number, exercise:exercises (id, name, gif_url, muscle_groups (name))`).eq("workout_id", workoutId).order("order_number");
    if (error) throw error;
    return data.map((item: any) => ({
      id: item.exercise.id,
      name: item.exercise.name,
      muscleGroup: item.exercise.muscle_groups?.name || "Geral",
      gif: item.exercise.gif_url,
      targetSets: item.sets,
      targetReps: item.reps,
      workoutExerciseId: item.id
    }));
  },

  async startSession(workoutId: string, userId: string) {
    const { data, error } = await supabase.from("workout_sessions").insert([{ workout_id: workoutId, user_id: userId, started_at: new Date().toISOString() }]).select().single();
    if (error) throw error;
    return data;
  },

  async getActiveSession(workoutId: string) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;
    const { data, error } = await supabase.from("workout_sessions").select("*").eq("workout_id", workoutId).eq("user_id", user.id).is("ended_at", null).maybeSingle();
    if (error) return null;
    return data;
  },

  async finishSession(sessionId: string) {
    const { error } = await supabase.from("workout_sessions").update({ ended_at: new Date().toISOString() }).eq("id", sessionId);
    if (error) throw error;
  },

  // ==========================================
  // 5. FUNÇÕES DE LOGS (Salvar Cargas)
  // ==========================================

  async logSet(sessionId: string, exerciseId: string, weight: number, reps: number) {
    const { data, error } = await supabase.from("set_logs").insert([{ session_id: sessionId, exercise_id: exerciseId, weight_kg: weight, reps: reps }]).select().single();
    if (error) throw error;
    return data; 
  },

  async getSessionSets(sessionId: string, exerciseId: string) {
    const { data, error } = await supabase.from("set_logs").select("*").eq("session_id", sessionId).eq("exercise_id", exerciseId).order("created_at", { ascending: false });
    if (error) throw error;
    return data;
  },

  async deleteSet(logId: string) {
    const { error } = await supabase.from("set_logs").delete().eq("id", logId);
    if (error) throw error;
  },

  // ==========================================
  // 6. DASHBOARD / RESUMO / CALENDÁRIO (NOVO!)
  // ==========================================

  // --- Função que faltava para corrigir o erro 2339 ---
  async getWeekActivity() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    // Define o início da semana (Domingo)
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 (Dom) a 6 (Sab)
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - dayOfWeek);
    startOfWeek.setHours(0, 0, 0, 0);

    const { data } = await supabase
      .from("workout_sessions")
      .select("started_at")
      .eq("user_id", user.id)
      .not("ended_at", "is", null) // Só conta treinos finalizados
      .gte("started_at", startOfWeek.toISOString());

    if (!data) return [];

    // Retorna array de números dos dias treinados (ex: [1, 3])
    return data.map(s => new Date(s.started_at).getDay());
  },

  async getLastSessionSummary() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("Usuário não logado");

    // 1. Busca última sessão
    const { data: session, error } = await supabase
      .from("workout_sessions")
      .select("id, started_at, ended_at")
      .eq("user_id", user.id)
      .not("ended_at", "is", null) 
      .order("ended_at", { ascending: false })
      .limit(1)
      .maybeSingle(); 

    if (error || !session) return null;

    // 2. Calcula métricas
    const start = new Date(session.started_at).getTime();
    const end = new Date(session.ended_at).getTime();
    const durationMinutes = Math.round((end - start) / 1000 / 60);

    const { data: logs } = await supabase
      .from("set_logs")
      .select("weight_kg, reps")
      .eq("session_id", session.id);

    let tonnage = 0;
    let totalSets = 0;
    if (logs) {
      logs.forEach(log => {
        tonnage += (log.weight_kg * log.reps);
        totalSets++;
      });
    }

    // 3. CALCULA STREAK REAL
    const { data: allSessions } = await supabase
      .from("workout_sessions")
      .select("started_at")
      .eq("user_id", user.id)
      .not("ended_at", "is", null)
      .order("started_at", { ascending: false });

    let streak = 0;
    if (allSessions && allSessions.length > 0) {
      const uniqueWeeks = new Set(allSessions.map(s => getWeekIdentifier(new Date(s.started_at))));
      
      const today = new Date();
      let currentCheck = new Date();
      let hasBroken = false;

      const thisWeekId = getWeekIdentifier(today);
      if (uniqueWeeks.has(thisWeekId)) streak = 1;
      
      while (!hasBroken) {
        currentCheck.setDate(currentCheck.getDate() - 7);
        const previousWeekId = getWeekIdentifier(currentCheck);
        if (uniqueWeeks.has(previousWeekId)) {
          streak++;
        } else {
          hasBroken = true;
        }
        if (streak > 500) hasBroken = true; // Safety break
      }
    }

    return {
      duration: `${durationMinutes} min`,
      tonnage: `${(tonnage / 1000).toFixed(1)} ton`,
      exercises: totalSets, 
      calories: Math.round(durationMinutes * 6.5),
      streak: streak
    };
  }

};