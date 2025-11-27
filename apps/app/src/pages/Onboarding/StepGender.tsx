import { Button } from "../../components/ui/button"

export function StepGender({ value, onSelect }: any) {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Qual é o seu gênero?</h1>

      <div className="grid gap-3">
        {["Feminino", "Masculino", "Outro"].map(g => (
          <Button
            key={g}
            onClick={() => onSelect(g)}
            className="h-12 text-lg"
            variant={value === g ? "default" : "outline"}
            style={
              value === g
                ? { background: "linear-gradient(135deg, #6BBF43, #A1E673)", color: "white" }
                : {}
            }
          >
            {g}
          </Button>
        ))}
      </div>
    </div>
  )
}
