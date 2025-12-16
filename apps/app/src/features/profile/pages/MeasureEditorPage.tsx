import { useEffect, useState, useRef } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { ArrowLeft, Save, Loader2, Calendar, Camera, Plus } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { bodyService } from "../services/bodyService"
import { BodyMeasurement } from "../types"

export function MeasureEditorPage() {
  const navigate = useNavigate()
  const { date } = useParams()
  
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  
  const today = new Date().toISOString().split('T')[0]
  const [selectedDate, setSelectedDate] = useState(date || today)

  const [photoFiles, setPhotoFiles] = useState<{
    front?: File | null,
    side?: File | null,
    back?: File | null
  }>({})

  const [previews, setPreviews] = useState<{
    front?: string | null,
    side?: string | null,
    back?: string | null
  }>({})

  const [form, setForm] = useState<Partial<BodyMeasurement>>({
    weight_kg: 0,
    neck: 0, shoulders: 0, chest: 0, 
    abdomen: 0, waist: 0, hips: 0,
    arm_right: 0, arm_left: 0,
    forearm_right: 0, forearm_left: 0,
    thigh_right: 0, thigh_left: 0,
    calf_right: 0, calf_left: 0,
  })

  useEffect(() => {
    loadData()
  }, [selectedDate])

  const loadData = async () => {
    setIsLoading(true)
    try {
      const existingData = await bodyService.getByDate(selectedDate)
      
      if (existingData) {
        setForm(existingData)
        setPreviews({
            front: existingData.photo_front,
            side: existingData.photo_side,
            back: existingData.photo_back
        })
        setPhotoFiles({}) 
      } else {
        setForm({ ...form, id: undefined }) 
        setPreviews({})
        setPhotoFiles({})
      }
    } catch (error) {
      console.error(error)
    } finally {
      setIsLoading(false)
    }
  }

  const handlePhotoSelect = (type: 'front' | 'side' | 'back', e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0]
        setPhotoFiles(prev => ({ ...prev, [type]: file }))
        setPreviews(prev => ({ ...prev, [type]: URL.createObjectURL(file) }))
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      let urls = {
        front: form.photo_front,
        side: form.photo_side,
        back: form.photo_back
      }

      if (photoFiles.front) urls.front = await bodyService.uploadPhoto(photoFiles.front, 'front', selectedDate)
      if (photoFiles.side) urls.side = await bodyService.uploadPhoto(photoFiles.side, 'side', selectedDate)
      if (photoFiles.back) urls.back = await bodyService.uploadPhoto(photoFiles.back, 'back', selectedDate)

      await bodyService.saveMeasurement({
        ...form,
        date: selectedDate,
        photo_front: urls.front,
        photo_side: urls.side,
        photo_back: urls.back
      })

      navigate("/profile/measurements")
    } catch (error) {
      console.error(error)
      alert("Erro ao salvar. Verifique sua conexão.")
    } finally {
      setIsSaving(false)
    }
  }

  const handleChange = (field: keyof BodyMeasurement, value: string) => {
    setForm(prev => ({ ...prev, [field]: parseFloat(value) || 0 }))
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-fade-in">
      
      {/* Header Padrão */}
      <header className="px-4 py-4 flex items-center justify-between border-b border-slate-200 sticky top-0 bg-white z-20">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-600 hover:text-slate-900 transition rounded-full hover:bg-slate-100">
          <ArrowLeft size={22} />
        </button>
        <span className="text-lg font-bold text-slate-800">Registrar Evolução</span>
        <div className="w-8"></div>
      </header>

      {/* Main com padding inferior para a navbar */}
      <main className="p-4 space-y-6 flex-1 overflow-y-auto pb-28">
        
        {/* Seletor de Data */}
        <div className="flex items-center justify-center mb-2">
            <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm flex items-center gap-3">
                <Calendar className="text-green-600" size={18}/>
                <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="bg-transparent font-semibold text-slate-700 text-sm focus:outline-none cursor-pointer"
                />
            </div>
        </div>

        {/* Galeria de Fotos */}
        <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-2">Fotos</h3>
            <div className="grid grid-cols-3 gap-3">
                <PhotoUploadBox label="Frente" preview={previews.front} onSelect={(e) => handlePhotoSelect('front', e)} />
                <PhotoUploadBox label="Lado" preview={previews.side} onSelect={(e) => handlePhotoSelect('side', e)} />
                <PhotoUploadBox label="Costas" preview={previews.back} onSelect={(e) => handlePhotoSelect('back', e)} />
            </div>
        </div>

        {/* --- Listas de Medidas --- */}
        
        {/* Corporal (Inclui Peso) */}
        <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-2">Corporal</h4>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
                {/* Peso agora é um item normal da lista */}
                <InputMeasureRow label="Peso" value={form.weight_kg} onChange={v => handleChange('weight_kg', v)} unit="kg" />
            </div>
        </div>

        {/* Tronco & Core */}
        <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-2">Tronco & Core</h4>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
                <InputMeasureRow label="Pescoço" value={form.neck} onChange={v => handleChange('neck', v)} />
                <InputMeasureRow label="Ombros" value={form.shoulders} onChange={v => handleChange('shoulders', v)} />
                <InputMeasureRow label="Peitoral" value={form.chest} onChange={v => handleChange('chest', v)} />
                <InputMeasureRow label="Abdômen" value={form.abdomen} onChange={v => handleChange('abdomen', v)} />
                <InputMeasureRow label="Cintura" value={form.waist} onChange={v => handleChange('waist', v)} />
                <InputMeasureRow label="Quadril" value={form.hips} onChange={v => handleChange('hips', v)} />
            </div>
        </div>

        {/* Membros Superiores */}
        <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-2">Superiores</h4>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
                <InputMeasureRow label="Braço Direito" value={form.arm_right} onChange={v => handleChange('arm_right', v)} />
                <InputMeasureRow label="Braço Esquerdo" value={form.arm_left} onChange={v => handleChange('arm_left', v)} />
                <InputMeasureRow label="Antebraço Dir." value={form.forearm_right} onChange={v => handleChange('forearm_right', v)} />
                <InputMeasureRow label="Antebraço Esq." value={form.forearm_left} onChange={v => handleChange('forearm_left', v)} />
            </div>
        </div>

        {/* Membros Inferiores */}
        <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-2">Inferiores</h4>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden divide-y divide-slate-100">
                <InputMeasureRow label="Coxa Direita" value={form.thigh_right} onChange={v => handleChange('thigh_right', v)} />
                <InputMeasureRow label="Coxa Esquerda" value={form.thigh_left} onChange={v => handleChange('thigh_left', v)} />
                <InputMeasureRow label="Panturrilha Dir." value={form.calf_right} onChange={v => handleChange('calf_right', v)} />
                <InputMeasureRow label="Panturrilha Esq." value={form.calf_left} onChange={v => handleChange('calf_left', v)} />
            </div>
        </div>

        <div className="pt-6">
            <Button 
                onClick={handleSave}
                disabled={isSaving}
                // Usando um verde sólido padrão (green-600) para consistência
                className="w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-bold text-base shadow-sm transition-all active:scale-[0.98]"
            >
                {isSaving ? (
                    <>
                        <Loader2 className="animate-spin mr-2 h-5 w-5" /> Salvando...
                    </>
                ) : (
                    "Salvar"
                )}
            </Button>
        </div>

      </main>
    </div>
  )
}


function InputMeasureRow({ label, value, onChange, unit = "cm" }: { label: string, value?: number, onChange: (v: string) => void, unit?: string }) {
    return (
        <div className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors group">
            <label className="text-sm font-medium text-slate-700">{label}</label>
            <div className="flex items-center gap-2">
                <input 
                    type="number" 
                    value={value || ""} 
                    onChange={e => onChange(e.target.value)}
                    placeholder="-"
                    className="w-20 text-right bg-transparent font-semibold text-slate-900 focus:outline-none placeholder:text-slate-300"
                />
                <span className="text-xs text-slate-500 font-medium">{unit}</span>
            </div>
        </div>
    )
}

function PhotoUploadBox({ label, preview, onSelect }: { label: string, preview?: string | null, onSelect: (e: React.ChangeEvent<HTMLInputElement>) => void }) {
    const inputRef = useRef<HTMLInputElement>(null)
    return (
        <div 
            onClick={() => inputRef.current?.click()}
            className={`
                aspect-[3/4] rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all relative overflow-hidden shadow-sm
                ${preview ? 'border-0' : 'bg-white border-2 border-dashed border-slate-200 hover:border-green-400'}
            `}
        >
            {preview ? (
                <>
                    <img src={preview} className="w-full h-full object-cover" alt={label} />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition duration-200">
                        <div className="bg-white/20 backdrop-blur-sm p-2 rounded-full">
                            <Camera className="text-white w-6 h-6" />
                        </div>
                    </div>
                </>
            ) : (
                <div className="text-center p-2 flex flex-col items-center">
                    <div className="bg-slate-50 p-2 rounded-full mb-2 shadow-sm border border-slate-100">
                        <Plus className="w-5 h-5 text-green-500" />
                    </div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{label}</span>
                </div>
            )}
            <input type="file" ref={inputRef} onChange={onSelect} className="hidden" accept="image/*" />
        </div>
    )
}