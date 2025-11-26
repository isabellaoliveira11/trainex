import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"

import { Mail, Lock, Eye, EyeOff } from "lucide-react"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { supabase } from "../lib/supabaseClient"

export function LoginPage() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  async function handleSignIn() {
    setErrorMessage("")

    if (!email || !password) {
      setErrorMessage("Preencha e-mail e senha.")
      return
    }

    setLoading(true)

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password.trim()
      })

      if (error) {
        if (error.message.includes("Invalid login credentials")) {
          setErrorMessage("E-mail ou senha incorretos.")
        } else {
          setErrorMessage("Erro ao entrar. Tente novamente.")
        }

        setLoading(false)
        return
      }

      const user = data?.user

      if (!user) {
        setErrorMessage("Erro ao obter usuário.")
        setLoading(false)
        return
      }

      localStorage.setItem("trainex_user", JSON.stringify(user))

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("onboarding_completed")
        .eq("id", user.id)
        .single()

      if (profileError || !profile) {
        navigate("/onboarding")
        return
      }

      if (!profile.onboarding_completed) {
        navigate("/onboarding")
        return
      }

      navigate("/")

    } catch (err) {
      setErrorMessage("Erro inesperado. Tente novamente.")
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--color-bg)] text-[var(--color-text)]">
      
      <Card className="w-full max-w-sm shadow-sm border border-[var(--color-outline)] bg-[var(--color-card)]">
        <CardHeader className="flex flex-col items-center text-center space-y-2">
          
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center mb-1"
            style={{ background: "linear-gradient(135deg, #6BBF43, #A1E673)" }}
          >
            <span className="text-4xl font-extrabold text-white tracking-tight">T</span>
          </div>

          <CardTitle className="text-2xl font-bold tracking-tight">Trainex</CardTitle>
          <CardDescription className="text-[var(--color-muted)]">
            Entre para continuar
          </CardDescription>
        </CardHeader>

        <CardContent className="grid gap-5">
          
          {/* Email */}
          <div className="grid gap-2">
            <Label>E-mail</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />
              <Input
                type="email"
                placeholder="Digite seu e-mail"
                className="pl-10 h-11"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Senha */}
          <div className="grid gap-2">
            <Label>Senha</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--color-muted)]" />

              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Digite sua senha"
                className="pl-10 pr-10 h-11"
                value={password}
                onChange={e => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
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
            onClick={handleSignIn}
            disabled={loading}
          >
            {loading ? "Entrando..." : "Entrar"}
          </Button>

          <p className="text-sm text-center text-[var(--color-muted)]">
            Não possui conta?{" "}
            <Link
              to="/register"
              className="font-semibold underline text-[var(--color-primary)]"
            >
              Cadastrar
            </Link>
          </p>
        </CardFooter>
      </Card>

    </div>
  )
}
