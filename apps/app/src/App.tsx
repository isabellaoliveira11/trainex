import { createBrowserRouter, RouterProvider } from "react-router-dom"
import { AppLayout } from "./components/layout/AppLayout"

import { HomePage } from "./pages/HomePage"
import { LoginPage } from "./pages/LoginPage"
import { RegisterPage } from "./pages/RegisterPage"

const PlaceholderPage = ({ title }: { title: string }) => (
  <main className="flex-grow p-6 text-center">
    <h1 className="text-3xl font-bold text-slate-800">{title}</h1>
  </main>
)

const router = createBrowserRouter([
  {
    element: <AppLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/workout", element: <PlaceholderPage title="Treino" /> },
      { path: "/progress", element: <PlaceholderPage title="Progresso" /> },
      { path: "/profile", element: <PlaceholderPage title="Perfil" /> },
    ],
  },
  { path: "/login", element: <LoginPage /> },
  { path: "/register", element: <RegisterPage /> },
])

export default function App() {
  return <RouterProvider router={router} />
}
