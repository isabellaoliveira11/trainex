import { Input } from "../../components/ui/input"
import { Button } from "../../components/ui/button"

export function StepPhysical({ values, onChange, onFinish }: any) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Quase lá!</h1>
      <p className="text-gray-500">Precisamos só dos seus dados físicos básicos.</p>

      <div className="space-y-4">
        <Input
          type="number"
          placeholder="Idade"
          value={values.age}
          onChange={e => onChange(e.target.value, values.weight, values.height)}
        />

        <Input
          type="number"
          placeholder="Peso (kg)"
          value={values.weight}
          onChange={e => onChange(values.age, e.target.value, values.height)}
        />

        <Input
          type="number"
          placeholder="Altura (cm)"
          value={values.height}
          onChange={e => onChange(values.age, values.weight, e.target.value)}
        />
      </div>

      <Button
        className="w-full h-12 text-lg mt-4"
        style={{ background: "linear-gradient(135deg, #6BBF43, #A1E673)" }}
        onClick={onFinish}
      >
        Finalizar
      </Button>
    </div>
  )
}
