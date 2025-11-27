import { Button } from "../components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"

import { Mail, Lock, User, ArrowLeft } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { supabase } from "../lib/supabaseClient"

export function RegisterPage() {
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errorMessage, setErrorMessage] = useState("")
  const [loading, setLoading] = useState(false)

  async function handleSignUp() {
    setErrorMessage("")

    if (!name || !email || !password || !confirmPassword) {
      setErrorMessage("Preencha todos os campos.")
      return
    }

    if (password !== confirmPassword) {
      setErrorMessage("As senhas não coincidem.")
      return
    }

    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name },
        },
      })

      if (error) {
        if (error.message.includes("invalid email")) {
          setErrorMessage("E-mail inválido.")
        } else if (error.message.includes("password")) {
          setErrorMessage("Senha inválida. Use 6+ caracteres.")
        } else if (error.message.includes("User already registered")) {
          setErrorMessage("E-mail já cadastrado.")
        } else {
          setErrorMessage(error.message)
        }

        setLoading(false)
        return
      }

      if (data.user) {
        localStorage.setItem("trainex_user", JSON.stringify(data.user))
      }

      navigate("/onboarding")

    } catch (e) {
      setErrorMessage("Erro inesperado. Tente novamente.")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--color-bg)] text-[var(--color-text)]">
      <Card className="w-full max-w-sm border border-[var(--color-outline)] bg-[var(--color-card)] shadow-sm">
        
        <CardHeader className="space-y-1">
          <div className="flex items-center gap-4 mb-2">
            <Link to="/login" className="text-[var(--color-text)] hover:text-[var(--color-primary)]">
              <ArrowLeft className="h-6 w-6" />
            </Link>
            <CardTitle className="text-2xl font-semibold tracking-tight">
              Criar conta
            </CardTitle>
          </div>

          <CardDescription className="text-[var(--color-muted)]">
            Comece a acompanhar sua evolução!
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-5">
          {/* Nome */}
          <div className="grid gap-2">
            <Label className="font-medium">Nome completo</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />
              <Input
                placeholder="Seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
          </div>

          {/* Email */}
          <div className="grid gap-2">
            <Label className="font-medium">E-mail</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />
              <Input
                type="email"
                placeholder="seuemail@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
          </div>

          {/* Senha */}
          <div className="grid gap-2">
            <Label className="font-medium">Senha</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />
              <Input
                type="password"
                placeholder="Crie uma senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
          </div>

          {/* Confirmar senha */}
          <div className="grid gap-2">
            <Label className="font-medium">Confirmar senha</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />
              <Input
                type="password"
                placeholder="Repita a senha"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="pl-10 h-11"
              />
            </div>
          </div>

          {errorMessage && (
            <p className="text-red-500 text-sm text-center">{errorMessage}</p>
          )}
        </CardContent>

        <CardFooter className="flex flex-col gap-4">
          <Button
            className="w-full h-11 text-white font-semibold"
            style={{ background: "linear-gradient(135deg, #6BBF43, #A1E673)" }}
            onClick={handleSignUp}
            disabled={loading}
          >
            {loading ? "Criando conta..." : "Cadastrar"}
          </Button>

          <p className="text-sm text-center text-[var(--color-muted)]">
            Já possui uma conta?{" "}
            <Link
              to="/login"
              className="font-semibold underline text-[var(--color-primary)]"
            >
              Entrar
            </Link>
          </p>
        </CardFooter>

      </Card>
    </div>
  )
}
