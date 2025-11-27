import { Button } from "../../components/ui/button"

export function StepFrequency({ value, onSelect }: any) {
  const options = ["2x por semana", "3x", "4x", "5x", "6x", "7x"]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Com que frequência você treina?</h1>

      <div className="grid grid-cols-2 gap-3">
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
