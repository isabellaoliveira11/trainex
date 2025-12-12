import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { Button } from "../../../components/ui/button"
import { ChevronLeft, Check, ChevronDown, ChevronUp, Dumbbell, Loader2, Search } from "lucide-react"
import { workoutService } from "../services/workoutService"
import { supabase } from "../../../lib/supabaseClient" 

// Definição local ou importada dos tipos
interface ExerciseData {
  id: string
  name: string
  gif_url: string | null
  muscle_group_id: string
  // O Supabase retorna o join assim:
  muscle_groups: { name: string } | null 
}

export function SelectExercises() {
  const { id, workoutId } = useParams() 
  // id = planId, workoutId = id do treino específico
  const navigate = useNavigate()
  
  const [exercises, setExercises] = useState<ExerciseData[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [expandedGroup, setExpandedGroup] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState("")

  useEffect(() => {
    if (workoutId) {
      loadData();
    }
  }, [workoutId])

  const loadData = async () => {
    try {
      setIsLoading(true);
      
      // 1. Busca Catálogo Completo (com nome do grupo muscular)
      const { data: exercisesData, error } = await supabase
        .from("exercises")
        .select(`
          id, 
          name, 
          gif_url, 
          muscle_group_id,
          muscle_groups ( name )
        `)
        .order('name');
        
      if (error) throw error;

      // 2. Busca exercícios que JÁ estão neste treino
      const existingIds = await workoutService.getWorkoutExercises(workoutId!);

      setExercises(exercisesData as any);
      setSelectedIds(existingIds); // Marca os checks
    } catch (error) {
      console.error("Erro ao carregar:", error);
      alert("Erro ao carregar exercícios.");
    } finally {
      setIsLoading(false);
    }
  }

  // Agrupa exercícios por Nome do Grupo Muscular
  const groupedExercises = exercises.reduce((acc, ex) => {
    // Pega o nome do grupo do join, ou "Outros" se falhar
    const groupName = ex.muscle_groups?.name || "Outros";
    
    if (!acc[groupName]) acc[groupName] = [];
    
    // Filtro de Busca Local
    if (ex.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        acc[groupName].push(ex);
    }
    return acc;
  }, {} as Record<string, ExerciseData[]>);

  // Ordena os grupos alfabeticamente
  const sortedGroups = Object.keys(groupedExercises).sort();

  const toggleGroup = (group: string) => {
    setExpandedGroup(expandedGroup === group ? null : group);
  }

  const toggleExercise = (exerciseId: string) => {
    setSelectedIds((prev) =>
      prev.includes(exerciseId)
        ? prev.filter((id) => id !== exerciseId)
        : [...prev, exerciseId]
    )
  }

  const handleSave = async () => {
    if (!workoutId) return;
    
    try {
      setIsSaving(true);
      await workoutService.saveWorkoutExercises(workoutId, selectedIds);
      navigate(`/workout/${id}`); 
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Erro ao salvar treino. Tente novamente.");
    } finally {
      setIsSaving(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-slate-500 gap-2">
         <Loader2 className="animate-spin text-lime-600" size={32} />
         <p className="text-sm">Carregando biblioteca...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      {/* Header Fixo */}
      <header className="sticky top-0 z-20 flex flex-col bg-white shadow-sm border-b border-slate-200">
        <div className="flex items-center justify-between px-4 py-3">
            <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:bg-slate-100 rounded-full">
            <ChevronLeft size={24} />
            </button>
            <h1 className="text-base font-bold text-slate-900">
            Adicionar Exercícios
            </h1>
            <div className="w-8" />
        </div>
        
        {/* Barra de Busca */}
        <div className="px-4 pb-3">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Buscar exercício (ex: Supino)" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-slate-100 border-none rounded-lg text-slate-900 focus:ring-2 focus:ring-lime-500 outline-none"
                />
            </div>
        </div>
      </header>

      {/* Lista Principal */}
      <main className="flex-grow p-4 pb-32 max-w-3xl mx-auto w-full space-y-3">
        {sortedGroups.map((group) => {
            const groupList = groupedExercises[group];
            if (groupList.length === 0) return null; // Esconde grupo vazio na busca

            const isOpen = expandedGroup === group || searchTerm.length > 0; // Abre tudo se estiver buscando
            const selectedCountInGroup = groupList.filter(ex => selectedIds.includes(ex.id)).length;

            return (
              <div key={group} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                
                {/* Botão do Acordeão */}
                <button 
                  onClick={() => toggleGroup(group)}
                  className="w-full flex items-center justify-between p-4 bg-white hover:bg-slate-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-bold text-slate-800 text-lg">{group}</span>
                    {selectedCountInGroup > 0 && (
                        <span className="bg-lime-100 text-lime-700 text-xs font-bold px-2 py-0.5 rounded-full">
                            {selectedCountInGroup}
                        </span>
                    )}
                  </div>
                  {isOpen ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>

                {/* Área Expansível */}
                {isOpen && (
                  <div className="border-t border-slate-100 bg-slate-50/50">
                    {groupList.map((ex) => {
                      const isSelected = selectedIds.includes(ex.id);
                      return (
                        <div 
                          key={ex.id}
                          onClick={() => toggleExercise(ex.id)}
                          className={`flex items-center p-3 cursor-pointer transition-colors border-b last:border-0 border-slate-100 ${
                            isSelected ? "bg-lime-50" : "hover:bg-white"
                          }`}
                        >
                          {/* Avatar do GIF */}
                          <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex-shrink-0 overflow-hidden flex items-center justify-center mr-3 relative">
                             {ex.gif_url ? (
                                 <img 
                                    src={ex.gif_url} 
                                    alt={ex.name}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.opacity = '0';
                                    }}
                                 />
                             ) : (
                                 <Dumbbell size={20} className="text-slate-300" />
                             )}
                          </div>

                          <div className="flex-grow pr-2">
                            <span className={`font-medium text-sm sm:text-base ${isSelected ? "text-lime-800" : "text-slate-700"}`}>
                                {ex.name}
                            </span>
                          </div>

                          <div className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center transition-all ${
                              isSelected ? "bg-lime-500 border-lime-500" : "border-slate-300 bg-white"
                          }`}>
                              {isSelected && <Check size={14} className="text-white" />}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
        })}
        
        {/* Estado Vazio da Busca */}
        {Object.keys(groupedExercises).length === 0 && (
            <div className="text-center py-10 text-slate-500">
                <p>Nenhum exercício encontrado para "{searchTerm}"</p>
            </div>
        )}
      </main>

      {/* Footer Fixo */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
        <div className="max-w-3xl mx-auto flex gap-4 items-center">
            <div className="text-sm text-slate-500 hidden sm:block">
                {selectedIds.length} selecionados
            </div>
            <Button
                onClick={handleSave}
                disabled={isSaving} // Permite salvar 0 para limpar o treino
                className="w-full bg-lime-600 hover:bg-lime-500 text-white font-bold h-12 rounded-xl shadow-lg shadow-lime-600/20 active:scale-95 transition-transform disabled:opacity-70"
            >
                {isSaving ? (
                    <Loader2 className="animate-spin mr-2" />
                ) : (
                    `Salvar Treino (${selectedIds.length})`
                )}
            </Button>
        </div>
      </div>
    </div>
  )
}