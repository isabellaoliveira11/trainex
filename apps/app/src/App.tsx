import { createBrowserRouter, RouterProvider } from 'react-router-dom'

// Componente de Layout
import { AppLayout } from './components/layout/AppLayout'

// Páginas
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RegisterPage } from './pages/RegisterPage'

// Páginas "Placeholder" para a navbar
const PlaceholderPage = ({ title }: { title: string }) => (
  <main className="flex-grow p-6">
    <h1 className="text-3xl font-bold">{title}</h1>
  </main>
)

const router = createBrowserRouter([
  // Rotas que usam o AppLayout principal (com cabeçalho e navbar)
  {
    element: <AppLayout />,
    children: [
      {
        path: '/',
        element: <HomePage />,
      },
      {
        path: '/workout',
        element: <PlaceholderPage title="Treino" />,
      },
      {
        path: '/progress',
        element: <PlaceholderPage title="Progresso" />,
      },
      {
        path: '/profile',
        element: <PlaceholderPage title="Perfil" />,
      },
    ]
  },
  // Rotas sem o layout (ex: login, cadastro)
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/register',
    element: <RegisterPage />,
  },
])

function App() {
  return <RouterProvider router={router} />
}

export default App
