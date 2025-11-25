import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Button } from "../../components/ui/button"
import { Card, CardHeader, CardContent } from "../../components/ui/card"
import { Input } from "../../components/ui/input"
import { Label } from "../../components/ui/label"

export function LoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      alert("Preencha todos os campos.")
      return
    }

    localStorage.setItem("user", JSON.stringify({ email }))
    navigate("/")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <Card className="w-full max-w-sm shadow border border-slate-200 bg-white">
        <CardHeader>
          <h1 className="text-2xl font-bold text-center text-slate-900">Entrar</h1>
          <p className="text-sm text-center text-slate-600">
            Bem-vindo de volta ao Trainex
          </p>
        </CardHeader>

        <CardContent>
          <form className="space-y-4" onSubmit={handleLogin}>
            <div>
              <Label>E-mail</Label>
              <Input
                type="email"
                placeholder="seuemail@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <Label>Senha</Label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <Button className="w-full bg-lime-600 hover:bg-lime-500" type="submit">
              Entrar
            </Button>

            <p className="text-center text-sm mt-2">
              Não tem conta?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-lime-600 font-semibold cursor-pointer hover:underline"
              >
                Criar conta
              </span>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
