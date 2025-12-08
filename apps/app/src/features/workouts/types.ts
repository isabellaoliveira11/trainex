// =================================================
// WORKOUT PLAN (Plano de treino – Tabela workout_plans)
// =================================================
export interface WorkoutPlan {
  id: string
  user_id: string
  name: string
  created_at: string
}

// =================================================
// WORKOUT (Treino individual – Tabela workouts)
// =================================================
export interface Workout {
  id: string
  plan_id: string
  name: string
  order_number: number
}

// =================================================
// EXERCISE (Exercício base – Tabela exercises)
// =================================================
export interface Exercise {
  id: string
  name: string
  muscle_group: string
  gif_url?: string
}

// =================================================
// WORKOUT_EXERCISES (Exercício dentro do treino)
// =================================================
export interface WorkoutExercise {
  id: string
  workout_id: string
  exercise_id: string
  sets: number
  reps: string
  exercise?: Exercise // join opcional
}

// =================================================
// WORKOUT SESSION (Registro de treino ao vivo)
// =================================================
export interface WorkoutSession {
  id: string
  user_id: string
  workout_id: string
  started_at: string
  ended_at?: string
}

// =================================================
// SET LOGS (Registro de cada série)
// =================================================
export interface SetLog {
  id: string
  session_id: string
  exercise_id: string
  reps: number
  weight_kg: number
}
