import { createBrowserRouter, RouterProvider } from "react-router-dom"

// Layout
import { AppLayout } from "./components/layout/AppLayout"

// Home
import { HomePage } from "./screens/Home/HomePage"

// Auth
import { LoginPage } from "./pages/auth/LoginPage"
import { RegisterPage } from "./pages/auth/RegisterPage"

// Workout
import { WorkoutIndex } from "./screens/Workout/WorkoutIndex"
import { PlanDetail } from "./screens/Workout/PlanDetail"
import { SelectExercises } from "./screens/Workout/SelectExercises"
import { WorkoutSession } from "./screens/Workout/WorkoutSession"
import { ExerciseDetail } from "./screens/Workout/ExerciseDetail"

// Profile
import { ProfileIndex } from "./screens/Profile/ProfileIndex"

// Progress
import { ProgressPage } from "./screens/Progress/ProgressPage"


const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      // 🏠 Home
      { path: "/", element: <HomePage /> },

      // 💪 Workout
      {
        path: "workout",
        children: [
          { index: true, element: <WorkoutIndex /> },
          { path: ":id", element: <PlanDetail /> },
          { path: ":id/select", element: <SelectExercises /> },
          {
            path: ":id/workout/:workoutId",
            element: <WorkoutSession />,
          },
          {
            path: ":id/workout/:workoutId/exercise/:exerciseId",
            element: <ExerciseDetail />,
          },
        ],
      },

      // 📊 Progresso
      { path: "progress", element: <ProgressPage /> },

      // 👤 Perfil
      { path: "profile", element: <ProfileIndex /> },
    ],
  },

  // Auth
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
])

export default function App() {
  return <RouterProvider router={router} />
}
