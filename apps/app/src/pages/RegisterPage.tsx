// src/pages/RegisterPage.tsx

// CORRIGIDO: Usando caminhos relativos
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

export function RegisterPage() {
  const navigate = useNavigate()

  function handleSignUp() {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <div className="flex items-center gap-4 mb-2">
            <Link to="/login">
              <ArrowLeft className="h-6 w-6"/>
            </Link>
            <CardTitle className="text-2xl">Cadastrar</CardTitle>
          </div>
          <CardDescription>Crie sua conta para começar a evoluir.</CardDescription>
        </CardHeader>

        <CardContent className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Nome completo</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="name" placeholder="Digite seu nome" required className="pl-10" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="email">E-mail</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="email" type="email" placeholder="Digite seu e-mail" required className="pl-10" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="password">Senha</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="password" type="password" placeholder="Crie uma senha" required className="pl-10" />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="confirm-password">Confirme sua senha</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input id="confirm-password" type="password" placeholder="Confirme sua senha" required className="pl-10" />
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-4">
          <Button className="w-full" onClick={handleSignUp}>Cadastrar</Button>
          <p className="text-sm text-center text-muted-foreground">
            Já tem conta?{" "}
            <Link to="/login" className="underline text-primary-600 font-semibold">
              Entrar
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}