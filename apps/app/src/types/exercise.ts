// apps/app/src/types/exercise.ts

export interface Exercise {
  id: number;
  name: string;
  muscleGroup: string;
  gifUrl: string;
}

export interface Workout {
  id: number;
  name: string;
  exercises: number;
  exerciseList?: Exercise[];
}

export interface WorkoutPlan {
  id: number;
  name: string;
  createdAt: string;
  workouts: Workout[];
}
