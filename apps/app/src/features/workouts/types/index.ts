
// 1. Tabela: workout_plans
export interface WorkoutPlan {
  id: string;
  user_id: string;
  name: string;
  created_at: string;
}

// 2. Tabela: workouts
export interface Workout {
  id: string;
  plan_id: string;
  name: string;
  order_number?: number;
  created_at: string;
  workout_exercises?: { count: number }[]; 
}

// 3. Junção para Detalhes
export interface WorkoutPlanDetails extends WorkoutPlan {
  workouts: Workout[];
}

// 4. Tabela: exercises
export interface Exercise {
  id: string;
  name: string;
  gif_url: string | null;
  muscle_group_id: string;
  muscle_groups?: { 
    name: string; 
  }; 
}

// 5. Tabela: workout_exercises
export interface WorkoutExercise {
  id: string;
  workout_id: string;
  exercise_id: string;
  sets: number | null;
  reps: string | null;
  order_number: number;
}

// 6. Tabela: workout_sessions
export interface WorkoutSession {
  id: string;
  user_id: string;
  workout_id: string;
  started_at: string;
  ended_at?: string;
}

// 7. Tabela: set_logs (O histórico de execução)
export interface SetLog {
  id: string;
  session_id: string;
  exercise_id: string;
  weight_kg: number;
  reps: number;
  created_at: string;
}