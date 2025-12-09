import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { AppLayout } from "./components/layout/AppLayout"

// Pages
import { HomePage } from "./pages/HomePage"
import { LoginPage } from "./pages/LoginPage"
import { RegisterPage } from "./pages/RegisterPage"
import { OnboardingPage } from "./pages/Onboarding/OnboardingPage"

// Features - Workout
import { WorkoutIndex } from "./pages/workout"
import { PlanDetail } from "./pages/workout/plan-detail"
import { SelectExercises } from "./pages/workout/select-exercises"
import { WorkoutSession } from "./pages/workout/workout-session"  
import { ExerciseDetail } from "./pages/workout/exercise-detail"
import { WorkoutFinished } from "./pages/workout/WorkoutFinished" 

// Features - Progress & Profile
import { ProgressPage } from "./features/progress/pages/ProgressPage"
import { ProfilePage } from "./features/profile/pages/ProfilePage"

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },

      // Rotas de Treino
      {
        path: "workout",
        children: [
          { index: true, element: <WorkoutIndex /> }, 
          { path: ":id", element: <PlanDetail /> }, 
          { path: ":id/select", element: <SelectExercises /> }, 
          { path: ":id/workout/:workoutId/select", element: <SelectExercises />}, 
          { path: ":id/workout/:workoutId", element: <WorkoutSession /> },
          { path: ":id/workout/:workoutId/exercise/:exerciseId", element: <ExerciseDetail /> }, 
          { path: "finished", element: <WorkoutFinished /> }, 
        ],
      },

      // Rotas Principais (Barra de Navegação)
      { path: "progress", element: <ProgressPage /> },
      { path: "profile", element: <ProfilePage /> },
    ],
  },

  // Rotas sem Layout (Login, Cadastro, Onboarding)
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/onboarding", element: <OnboardingPage /> },
])

export default function App() {
  return <RouterProvider router={router} />
}