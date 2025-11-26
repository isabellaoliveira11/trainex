import { Button } from "../../components/ui/button"

export function StepGoal({ value, onSelect }: any) {
  const options = [
    "Emagrecer",
    "Ganhar Massa",
    "Definir",
    "Saúde Geral",
    "Resistência"
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Qual é seu objetivo principal?</h1>

      <div className="grid gap-3">
        {options.map(opt => (
          <Button
            key={opt}
            onClick={() => onSelect(opt)}
            className="h-14 text-lg"
            variant={value === opt ? "default" : "outline"}
            style={
              value === opt
                ? { background: "linear-gradient(135deg, #6BBF43, #A1E673)", color: "white" }
                : {}
            }
          >
            {opt}
          </Button>
        ))}
      </div>
    </div>
  )
}
