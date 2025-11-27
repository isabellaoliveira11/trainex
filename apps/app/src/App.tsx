import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { AppLayout } from "./components/layout/AppLayout"

import { HomePage } from "./pages/HomePage"
import { LoginPage } from "./pages/LoginPage"
import { RegisterPage } from "./pages/RegisterPage"

import { WorkoutIndex } from "./pages/workout"
import { PlanDetail } from "./pages/workout/plan-detail"
import { SelectExercises } from "./pages/workout/select-exercises"
import { WorkoutSession } from "./pages/workout/workout-session"  
import { ExerciseDetail } from "./pages/workout/exercise-detail"
import { OnboardingPage } from "./pages/Onboarding/OnboardingPage"

const PlaceholderPage = ({ title }: { title: string }) => (
  <main className="flex-grow p-6 text-center h-screen flex flex-col items-center justify-center">
    <h1 className="text-3xl font-bold text-slate-800 mb-2">{title}</h1>
    <p className="text-gray-500">Página em construção</p>
  </main>
)

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },

      {
        path: "workout",
        children: [
          { index: true, element: <WorkoutIndex /> }, 
          { path: ":id", element: <PlanDetail /> }, 
          { path: ":id/select", element: <SelectExercises /> }, 
          { path: ":id/workout/:workoutId", element: <WorkoutSession /> },
          { path: ":id/workout/:workoutId/exercise/:exerciseId", element: <ExerciseDetail /> }, 
        ],
      },

      { path: "progress", element: <PlaceholderPage title="Progresso" /> },
      { path: "profile", element: <PlaceholderPage title="Perfil" /> },
    ],
  },

  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },

    { path: "/onboarding", element: <OnboardingPage /> },

])

export default function App() {
  return <RouterProvider router={router} />
}
