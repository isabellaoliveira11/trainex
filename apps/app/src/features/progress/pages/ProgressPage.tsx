import { useState } from "react"
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Dumbbell, 
  Trophy, 
  Zap, 
  Activity, 
  ChevronRight,
  ArrowUpRight
} from "lucide-react"

export function ProgressPage() {
  // === DADOS MOCKADOS (INTELIGENTES) ===
  
  // Resumo do Mês
  const summary = {
    workouts: 14,
    workoutsDiff: "+2", // Comparado ao mês passado
    volume: "52.4 ton",
    volumeDiff: "+12%", // Tendência de alta
    time: "12h 30m",
    intensity: "Alta"
  }

  // Gráfico de Volume Semanal (Simulado com CSS)
  // Value é de 0 a 100 para altura da barra
  const weeklyVolume = [
    { day: "S", value: 40, label: "2.1t" },
    { day: "T", value: 70, label: "4.5t" },
    { day: "Q", value: 30, label: "1.8t" },
    { day: "Q", value: 85, label: "5.2t" }, // Dia de pico
    { day: "S", value: 60, label: "3.5t" },
    { day: "S", value: 90, label: "6.0t" },
    { day: "D", value: 0, label: "Off" },
  ]

  // Distribuição Muscular (Foco da Semana)
  const muscleSplit = [
    { name: "Pernas", percentage: 45, color: "bg-lime-500" },
    { name: "Peito", percentage: 30, color: "bg-blue-500" },
    { name: "Costas", percentage: 25, color: "bg-orange-500" },
  ]

  // Recordes Recentes (PRs)
  const records = [
    { exercise: "Supino Reto", value: "80kg", prev: "76kg", date: "Há 2 dias" },
    { exercise: "Agachamento", value: "110kg", prev: "105kg", date: "Hoje" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-24">
      
      {/* Header Premium */}
      <header className="px-6 pt-8 pb-6 bg-white sticky top-0 z-10 border-b border-slate-100">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Análise</h1>
            <p className="text-sm text-slate-500 font-medium flex items-center gap-1">
              Dezembro 2025 <ChevronRight size={14} />
            </p>
          </div>
          {/* Badge "Pro" Fake */}
          <div className="bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider flex items-center gap-1 shadow-lg shadow-slate-900/20">
            <Zap size={10} className="fill-yellow-400 text-yellow-400" /> PRO
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 space-y-6">
        
        {/* === HERO CARD: ESFORÇO RELATIVO === */}
        {/* Pique Strava: Mostra se você está treinando mais ou menos que o habitual */}
        <div className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden">
            {/* Background Decorativo */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-lime-100 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
            
            <div className="flex items-center gap-2 mb-2 relative z-10">
                <Activity size={18} className="text-lime-600" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Esforço Relativo</span>
            </div>
            
            <div className="flex items-end gap-3 relative z-10">
                <h2 className="text-4xl font-black text-slate-900">Alta</h2>
                <div className="flex items-center text-lime-600 font-bold text-sm mb-1.5 bg-lime-50 px-2 py-0.5 rounded-full">
                    <TrendingUp size={14} className="mr-1" /> +12%
                </div>
            </div>
            <p className="text-sm text-slate-500 mt-2 relative z-10 leading-relaxed">
                Você manteve uma intensidade <strong className="text-slate-800">maior</strong> do que a sua média nas últimas 3 semanas. Ótimo trabalho!
            </p>
        </div>

        {/* === GRID DE KPI (Indicadores Chave) === */}
        <div className="grid grid-cols-2 gap-4">
            {/* Treinos */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-slate-50 rounded-lg text-slate-600"><Dumbbell size={18} /></div>
                    <span className="text-xs font-bold text-lime-600 bg-lime-50 px-1.5 py-0.5 rounded flex items-center">
                        <ArrowUpRight size={12} /> {summary.workoutsDiff}
                    </span>
                </div>
                <span className="text-2xl font-bold text-slate-900 block">{summary.workouts}</span>
                <span className="text-xs text-slate-400 font-medium">Treinos Realizados</span>
            </div>

            {/* Volume Total */}
            <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                 <div className="flex justify-between items-start mb-2">
                    <div className="p-2 bg-slate-50 rounded-lg text-slate-600"><TrendingUp size={18} /></div>
                    <span className="text-xs font-bold text-lime-600 bg-lime-50 px-1.5 py-0.5 rounded flex items-center">
                        <ArrowUpRight size={12} /> {summary.volumeDiff}
                    </span>
                </div>
                <span className="text-2xl font-bold text-slate-900 block">{summary.volume}</span>
                <span className="text-xs text-slate-400 font-medium">Carga Total</span>
            </div>
        </div>

        {/* === GRÁFICO DE VOLUME SEMANAL === */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-md">
            <div className="flex justify-between items-center mb-6">
                 <h3 className="font-bold text-slate-800">Volume Semanal</h3>
                 <span className="text-xs text-slate-400 font-medium">Últimos 7 dias</span>
            </div>

            {/* Barras do Gráfico */}
            <div className="flex items-end justify-between gap-3 h-32">
                {weeklyVolume.map((day, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 w-full group cursor-pointer">
                        <div className="relative w-full h-full flex items-end">
                            {/* Barra com Gradiente */}
                            <div 
                                className={`w-full rounded-t-md transition-all duration-500 ease-out group-hover:opacity-80 ${day.value === 0 ? 'bg-slate-100 h-1' : 'bg-gradient-to-t from-slate-800 to-slate-600'}`}
                                style={{ height: day.value === 0 ? '4px' : `${day.value}%` }}
                            ></div>
                            
                            {/* Tooltip flutuante */}
                            {day.value > 0 && (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none">
                                    {day.label}
                                </div>
                            )}
                        </div>
                        <span className={`text-[10px] font-bold ${day.value > 80 ? 'text-slate-900' : 'text-slate-400'}`}>
                            {day.day}
                        </span>
                    </div>
                ))}
            </div>
        </div>

        {/* === DISTRIBUIÇÃO MUSCULAR === */}
        <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-md">
             <h3 className="font-bold text-slate-800 mb-4">Foco da Semana</h3>
             <div className="space-y-4">
                {muscleSplit.map((muscle) => (
                    <div key={muscle.name}>
                        <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">
                            <span>{muscle.name}</span>
                            <span>{muscle.percentage}%</span>
                        </div>
                        <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                                className={`h-full rounded-full ${muscle.color}`} 
                                style={{ width: `${muscle.percentage}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
             </div>
        </div>

        {/* === RECORDES PESSOAIS (PRs) === */}
        <div>
            <div className="flex items-center gap-2 mb-3 px-1">
                <Trophy size={16} className="text-yellow-500 fill-yellow-500" />
                <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wider">Novos Recordes</h3>
            </div>
            
            <div className="space-y-3">
                {records.map((pr, idx) => (
                    <div key={idx} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="font-bold text-slate-900">{pr.exercise}</p>
                            <p className="text-xs text-slate-400 mt-0.5">Anterior: {pr.prev} • {pr.date}</p>
                        </div>
                        <div className="text-right">
                             <span className="block text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-lime-500 to-lime-700">
                                 {pr.value}
                             </span>
                             <span className="text-[10px] font-bold text-lime-600 bg-lime-50 px-1.5 py-0.5 rounded uppercase">
                                 Novo PR
                             </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>

      </main>
    </div>
  )
}