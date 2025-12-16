import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/button";
import { ChevronLeft, Plus, ChevronRight, Scale, Loader2 } from "lucide-react";
import { bodyService } from "../services/bodyService";
import { BodyMeasurement } from "../types";

export function MeasurementsPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<BodyMeasurement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'stats' | 'list'>('list');

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const data = await bodyService.getHistory();
      setHistory(data);
    } catch (error) { console.error(error); } finally { setIsLoading(false); }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString.includes('T') ? dateString : `${dateString}T00:00:00`);
    return date.toLocaleDateString('pt-BR');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 animate-fade-in">
      {/* Header */}
      <header className="bg-white px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <button onClick={() => navigate("/profile")} className="p-2 -ml-2 text-slate-600 hover:text-slate-900 transition">
            <ChevronLeft size={24} />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Relatórios</h1>
        <div className="w-8"></div>
      </header>

      {/* Abas */}
      <div className="bg-white px-4 pb-4 pt-2">
          <div className="bg-slate-100 p-1 rounded-xl flex">
              <button onClick={() => setActiveTab('stats')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'stats' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-400'}`}>Estatísticas</button>
              <button onClick={() => setActiveTab('list')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeTab === 'list' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400'}`}>Medidas</button>
          </div>
      </div>

      {/* Lista Principal */}
      <main className="flex-grow p-4 pb-24 space-y-4">
        {isLoading ? (
            <div className="flex justify-center mt-10"><Loader2 className="animate-spin text-emerald-600"/></div>
        ) : history.length === 0 ? (
            <div className="text-center mt-20 text-slate-400">
                <Scale size={48} className="mx-auto mb-3 opacity-20"/>
                <p>Nenhum registro encontrado.</p>
                <Button variant="link" onClick={() => navigate("/profile/measurements/new")}>Registrar agora</Button>
            </div>
        ) : (
            history.map((item) => (
                <div key={item.date} className="animate-slide-up">
                    <p className="text-xs font-bold text-slate-400 mb-1 ml-1">{formatDate(item.date)}</p>
                    <div 
                        onClick={() => navigate(`/profile/measurements/${item.date}`)}
                        className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center justify-between cursor-pointer active:scale-95 transition"
                    >
                        <span className="text-slate-500 font-medium text-sm">Peso Corporal</span>
                        <div className="flex items-center gap-3">
                            <span className="text-lg font-bold text-slate-800">{item.weight_kg} kg</span>
                            <ChevronRight size={18} className="text-slate-300" />
                        </div>
                    </div>
                </div>
            ))
        )}
      </main>

      <button 
        onClick={() => navigate("/profile/measurements/new")}
        className="fixed bottom-24 right-6 w-14 h-14 bg-emerald-600 text-white rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition active:scale-90 z-50"
      >
        <Plus size={28} strokeWidth={3} />
      </button>
    </div>
  )
}