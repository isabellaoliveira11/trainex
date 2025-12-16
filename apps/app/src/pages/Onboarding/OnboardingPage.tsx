import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { supabase } from "../../lib/supabaseClient"

import { ProgressBar } from "./ProgressBar"
import { StepGender } from "./StepGender"
import { StepLevel } from "./StepLevel"
import { StepFrequency } from "./StepFrequency"
import { StepGoal } from "./StepGoal"
import { StepLocation } from "./StepLocation"
import { StepPhysical } from "./StepPhysical"

import {
  Gender,
  Level,
  Frequency,
  Goal,
  Location,
  OnboardingData
} from "../../types/onboarding"

export function OnboardingPage() {
  const navigate = useNavigate()

  const [step, setStep] = useState<number>(1)

  const [data, setData] = useState<OnboardingData>({
    gender: "",
    level: "",
    frequency: "",
    goal: "",
    location: "",
    birth_date: "",
    height: "",
    weight: "",
  })

  async function finishOnboarding() {
    const { data: auth } = await supabase.auth.getUser()
    const user = auth?.user

    if (!user) {
      navigate("/login")
      return
    }

    const { error: profileError } = await supabase
      .from("profiles")
      .update({
        gender: data.gender || null,
        level: data.level || null,
        frequency: data.frequency || null,
        goal: data.goal || null,
        location: data.location || null,
        birth_date: data.birth_date || null,
        height: data.height ? Number(data.height) : null,
        onboarding_completed: true,
        updated_at: new Date().toISOString(),
      })
      .eq("id", user.id)

    if (profileError) {
      console.error("Erro ao atualizar perfil:", profileError)
      return
    }

    if (data.weight) {
      const { error: measurementError } = await supabase
        .from("measurements")
        .insert({
          user_id: user.id,
          weight_kg: Number(data.weight),
          height_cm: Number(data.height) || null,
        })

      if (measurementError) {
        console.error("Erro ao salvar measurements:", measurementError)
      }
    }

    navigate("/")
  }

  return (
    <div className="min-h-screen p-6 flex items-center justify-center bg-slate-50">
      <div className="w-full max-w-md space-y-6">

        <ProgressBar value={(step / 6) * 100} />

        {step === 1 && (
          <StepGender
            value={data.gender as Gender}
            onSelect={(gender: Gender) => {
              setData({ ...data, gender })
              setStep(2)
            }}
          />
        )}

        {step === 2 && (
          <StepLevel
            value={data.level as Level}
            onSelect={(level: Level) => {
              setData({ ...data, level })
              setStep(3)
            }}
          />
        )}

        {step === 3 && (
          <StepFrequency
            value={data.frequency as Frequency}
            onSelect={(frequency: Frequency) => {
              setData({ ...data, frequency })
              setStep(4)
            }}
          />
        )}

        {step === 4 && (
          <StepGoal
            value={data.goal as Goal}
            onSelect={(goal: Goal) => {
              setData({ ...data, goal })
              setStep(5)
            }}
          />
        )}

        {step === 5 && (
          <StepLocation
            value={data.location as Location}
            onSelect={(location: Location) => {
              setData({ ...data, location })
              setStep(6)
            }}
          />
        )}

        {step === 6 && (
          <StepPhysical
            values={data}
            onChange={(
              birth_date: string,
              weight: number | string,
              height: number | string
            ) => {
              setData({ ...data, birth_date, weight, height })
            }}
            onFinish={finishOnboarding}
          />
        )}

      </div>
    </div>
  )
}