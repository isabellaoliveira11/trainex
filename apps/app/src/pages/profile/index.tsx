import { useState } from "react"
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, LabelList } from "recharts"
import { CalendarDays, X } from "lucide-react"
import { Button } from "../../components/ui/button"
import { DayPicker } from "react-day-picker"
import "react-day-picker/dist/style.css"

const userImageUrl =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=facearea&facepad=2"

const data = [
  { name: "JAN", value: 15 },
  { name: "FEV", value: 18 },
  { name: "MAR", value: 14 },
  { name: "ABR", value: 20 },
  { name: "MAI", value: 18 },
]

const weekDays = ["DOM", "SEG", "TER", "QUA", "QUI", "SEX", "SAB"]

export function ProfileIndex() {
  const today = new Date()
  const currentDay = today.getDay()
  const [showCalendar, setShowCalendar] = useState(false)

  // Mock dias ativos
  const mockSelectedDays = [
    new Date(2025, 9, 2),
    new Date(2025, 9, 3),
    new Date(2025, 9, 4),
    new Date(2025, 9, 5),
    new Date(2025, 9, 10),
    new Date(2025, 9, 11),
    new Date(2025, 9, 12),
    new Date(2025, 9, 13),
    new Date(2025, 9, 16),
    new Date(2025, 9, 17),
    new Date(2025, 9, 18),
    new Date(2025, 9, 19),
    new Date(2025, 9, 20),
    new Date(2025, 9, 24),
    new Date(2025, 9, 25),
    new Date(2025, 9, 26),
    new Date(2025, 9, 27),
  ]

  return (
    <div className="p-6 flex flex-col items-center text-slate-800 relative">
      {/* Avatar e Saudação */}
      <div className="flex flex-col items-center mt-4">
        <img
          src={userImageUrl}
          alt="Usuário"
          className="w-20 h-20 rounded-full border-4 border-white shadow-md"
        />
        <h2 className="mt-2 text-lg font-semibold">Olá, Isabela</h2>
      </div>

      {/* Cards de métricas */}
      <div className="flex justify-center gap-6 mt-6">
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-6 py-3 text-center">
          <p className="text-sm text-slate-500">Dias ativos</p>
          <p className="text-2xl font-bold text-lime-600">53</p>
        </div>
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-6 py-3 text-center">
          <p className="text-sm text-slate-500">Duração</p>
          <p className="text-2xl font-bold text-lime-600">32h</p>
        </div>
      </div>

      {/* Semana Atual */}
      <div className="w-full mt-10">
        <h3 className="text-center text-sm font-semibold text-slate-700 mb-2">
          Semana Atual
        </h3>
        <div className="flex justify-between text-xs font-medium">
          {weekDays.map((day, index) => (
            <div
              key={day}
              className={`flex flex-col items-center w-full ${
                index === currentDay ? "text-white" : "text-slate-500"
              }`}
            >
              <div
                className={`w-9 h-9 flex items-center justify-center rounded-full ${
                  index === currentDay
                    ? "bg-lime-600"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {23 + index}
              </div>
              <span className="mt-1">{day}</span>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-6">
          <Button
            className="bg-lime-600 hover:bg-lime-500 text-white gap-2 rounded-xl"
            onClick={() => setShowCalendar(true)}
          >
            <CalendarDays size={18} />
            Ver Histórico
          </Button>
        </div>
      </div>

      {/* Gráfico de Treinos por Mês */}
      <div className="w-full mt-10 bg-slate-50 border border-slate-200 rounded-2xl p-4">
        <h3 className="text-center text-sm font-semibold text-slate-700 mb-3">
          Treinos por mês
        </h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={data}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} />
            <Tooltip cursor={false} />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#84cc16">
              <LabelList dataKey="value" position="top" fill="#4b5563" fontSize={12} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* 🔹 MODAL COM BLUR */}
      {showCalendar && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-md z-50 flex items-center justify-center animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-xl w-[90%] max-w-md p-6 relative">
            <button
              onClick={() => setShowCalendar(false)}
              className="absolute top-3 right-3 text-slate-500 hover:text-red-500 transition"
            >
              <X size={22} />
            </button>

            <h2 className="text-lg font-semibold text-center text-slate-800 mb-3">
              Histórico de Treinos
            </h2>

            <DayPicker
              mode="multiple"
              selected={mockSelectedDays}
              month={new Date(2025, 9)}
              modifiersClassNames={{
                selected: "bg-lime-600 text-white rounded-full",
              }}
              styles={{
                caption: { color: "#1e293b", fontWeight: "600", fontSize: "1rem" },
                head_cell: { color: "#475569", fontSize: "0.8rem" },
                day: { fontSize: "0.85rem", width: "2.2rem", height: "2.2rem" },
              }}
            />
          </div>
        </div>
      )}
    </div>
  )
}
