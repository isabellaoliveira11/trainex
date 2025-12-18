import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { AppLayout } from "./components/layout/AppLayout"

import { HomePage } from "./pages/HomePage"
import { LoginPage } from "./pages/LoginPage"
import { RegisterPage } from "./pages/RegisterPage"
import { OnboardingPage } from "./pages/Onboarding/OnboardingPage"

import { WorkoutIndex } from "./features/workouts/pages/WorkoutIndexPage"
import { PlanDetail } from "./features/workouts/pages/WorkoutPlanDetailsPage"
import { SelectExercises } from "./features/workouts/pages/SelectExercisesPage" 
import { WorkoutSession } from "./features/workouts/pages/WorkoutSessionPage" 
import { ExerciseDetail } from "./features/workouts/pages/ExerciseDetailPage" 
import { WorkoutFinished } from "./features/workouts/pages/WorkoutFinishedPage" 

import { ProgressPage } from "./features/progress/pages/ProgressPage"

import { ProfilePage } from "./features/profile/pages/ProfilePage"
import { MeasurementsPage } from "./features/profile/pages/MeasurementsPage"
import { ProfileEditPage } from "./features/profile/pages/ProfileEditPage"
import { ProfileDataPage } from "./features/profile/pages/ProfileDataPage"
import { SettingsPage } from "./features/profile/pages/SettingsPage"
import { MeasureEditorPage } from "./features/profile/pages/MeasureEditorPage"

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
          { path: ":id/workout/:workoutId/select", element: <SelectExercises />}, 
          { path: ":id/workout/:workoutId", element: <WorkoutSession /> },
          { path: ":id/workout/:workoutId/exercise/:exerciseId", element: <ExerciseDetail /> }, 
          { path: "finished", element: <WorkoutFinished /> }, 
        ],
      },

      { path: "progress", element: <ProgressPage /> },

      { 
        path: "profile", 
        children: [
          { index: true, element: <ProfilePage /> }, 
          { path: "measurements", element: <MeasurementsPage /> }, 
          
          { path: "measurements/new", element: <MeasureEditorPage /> }, 
          { path: "measurements/:date", element: <MeasureEditorPage /> }, 

          { path: "edit", element: <ProfileEditPage /> }, 
          { path: "data", element: <ProfileDataPage /> },

          { path: "settings", element: <SettingsPage /> }, 
          { path: "notifications", element: <SettingsPage /> }, 
          { path: "security", element: <SettingsPage /> }, 
        ]
      },
    ],
  },

  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
  { path: "/onboarding", element: <OnboardingPage /> },
])

export default function App() {
  return <RouterProvider router={router} />
}