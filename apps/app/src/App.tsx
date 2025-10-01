import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'

// 1. Definimos nossas rotas aqui
const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  {
    path: '/login',
    element: <LoginPage />,
  },
])

// 2. O componente App agora apenas renderiza o nosso roteador
function App() {
  return <RouterProvider router={router} />
}

export default App