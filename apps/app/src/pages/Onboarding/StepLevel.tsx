import { Button } from "../../components/ui/button"

export function StepLevel({ value, onSelect }: any) {
  const options = [
    { label: "Iniciante", desc: "Menos de 1 ano de treino" },
    { label: "Intermediário", desc: "1 a 2 anos de treino" },
    { label: "Avançado", desc: "Mais de 2 anos de treino" },
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Qual é seu nível de experiência?</h1>

      <div className="grid gap-3">
        {options.map(opt => (
          <Button
            key={opt.label}
            onClick={() => onSelect(opt.label)}
            className="h-16 text-left px-4"
            variant={value === opt.label ? "default" : "outline"}
            style={
              value === opt.label
                ? { background: "linear-gradient(135deg, #6BBF43, #A1E673)", color: "white" }
                : {}
            }
          >
            <div className="flex flex-col">
              <span className="text-lg font-semibold">{opt.label}</span>
              <span className="text-sm opacity-80">{opt.desc}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  )
}
