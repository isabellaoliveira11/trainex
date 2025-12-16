import { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { User, Camera, ArrowLeft, Loader2, Save, Calendar, Ruler, Mail } from "lucide-react"
import { Button } from "../../../components/ui/button"
import { profileService } from "../services/profileService"

export function ProfileEditPage() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  
  const [name, setName] = useState("")
  const [height, setHeight] = useState("")
  const [birthDate, setBirthDate] = useState("") 
  const [gender, setGender] = useState("")       
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setIsLoading(true)
    try {
      const data = await profileService.getProfile()
      if (data) {
        setName(data.full_name || "")
        setHeight(data.height?.toString() || "")
        setBirthDate(data.birth_date || "")
        setGender(data.gender || "")
        setAvatarUrl(data.avatar_url)
      }
    } catch (error) {
      console.error("Erro ao carregar dados:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      setSelectedFile(file)
      setPreviewUrl(URL.createObjectURL(file))
    }
  }

  const handleSave = async () => {
    if (!name.trim()) return alert("Nome é obrigatório")

    setIsSaving(true)
    try {
      let finalAvatarUrl = avatarUrl

      if (selectedFile) {
        finalAvatarUrl = await profileService.uploadAvatar(selectedFile)
      }

      await profileService.updateProfile({
        full_name: name,
        height: height ? parseFloat(height) : undefined,
        birth_date: birthDate || undefined, 
        gender: gender || undefined,        
        avatar_url: finalAvatarUrl
      })

      navigate("/profile")
      
    } catch (error) {
      alert("Erro ao salvar perfil")
      console.error(error)
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin text-emerald-600 w-8 h-8"/></div>

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col animate-fade-in">
      
      {/* Header Clean */}
      <header className="px-4 py-4 flex items-center gap-4 bg-white sticky top-0 z-20 shadow-sm border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 text-slate-500 hover:text-slate-800 hover:bg-slate-50 rounded-full transition">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-bold text-slate-800">Editar Perfil</h1>
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6 pb-32 overflow-y-auto">
        
        {/* === CARD DE AVATAR === */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center">
          <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
            <div className="w-32 h-32 rounded-full bg-slate-50 overflow-hidden border-4 border-white shadow-lg ring-1 ring-slate-100">
              {previewUrl ? (
                <img src={previewUrl} className="w-full h-full object-cover" />
              ) : avatarUrl ? (
                <img src={avatarUrl} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-100 text-slate-300">
                  <User size={64} />
                </div>
              )}
            </div>

            <div className="absolute bottom-1 right-1 bg-emerald-500 text-white p-2.5 rounded-full border-4 border-white shadow-md hover:bg-emerald-600 transition active:scale-95">
              <Camera size={18} />
            </div>

            <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
          </div>
          <p className="text-xs text-slate-400 mt-4 font-medium uppercase tracking-wide">Toque para alterar</p>
        </div>

        {/* === CARD DE DADOS PESSOAIS === */}
        <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider ml-2">Dados Pessoais</h3>
            
            <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm space-y-5">
            
                {/* Nome */}
                <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1">Nome Completo</label>
                    <input 
                    type="text" 
                    value={name}
                    onChange={e => setName(e.target.value)}
                    className="w-full p-4 bg-slate-50 rounded-xl border-transparent focus:bg-white focus:border-emerald-500 border-2 outline-none font-semibold text-slate-800 transition-all placeholder:text-slate-300"
                    placeholder="Digite seu nome"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {/* Altura */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-1">
                            <Ruler size={14} className="text-emerald-500"/> Altura
                        </label>
                        <div className="relative">
                            <input 
                                type="number" 
                                value={height}
                                onChange={e => setHeight(e.target.value)}
                                className="w-full p-4 bg-slate-50 rounded-xl border-transparent focus:bg-white focus:border-emerald-500 border-2 outline-none font-semibold text-slate-800 transition-all placeholder:text-slate-300"
                                placeholder="0"
                            />
                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400">cm</span>
                        </div>
                    </div>

                    {/* Gênero */}
                    <div className="space-y-1.5">
                        <label className="text-sm font-bold text-slate-700 ml-1">Gênero</label>
                        <div className="relative">
                            <select 
                                value={gender}
                                onChange={e => setGender(e.target.value)}
                                className="w-full p-4 bg-slate-50 rounded-xl border-transparent focus:bg-white focus:border-emerald-500 border-2 outline-none font-semibold text-slate-800 transition-all appearance-none"
                            >
                                <option value="">Selecione</option>
                                <option value="male">Masculino</option>
                                <option value="female">Feminino</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Data de Nascimento */}
                <div className="space-y-1.5">
                    <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-1">
                        <Calendar size={14} className="text-emerald-500"/> Nascimento
                    </label>
                    <input 
                    type="date" 
                    value={birthDate}
                    onChange={e => setBirthDate(e.target.value)}
                    className="w-full p-4 bg-slate-50 rounded-xl border-transparent focus:bg-white focus:border-emerald-500 border-2 outline-none font-semibold text-slate-600 transition-all"
                    />
                </div>

            </div>
        </div>

        {/* Botão Salvar */}
        <div className="pt-2">
          <Button 
            onClick={handleSave}
            disabled={isSaving}
            className="w-full py-6 text-base font-bold bg-emerald-600 hover:bg-emerald-500 rounded-2xl shadow-lg shadow-emerald-200 transition-all active:scale-[0.98]"
          >
            {isSaving ? <Loader2 className="animate-spin mr-2" /> : <Save className="mr-2" size={20}/>}
            Salvar Alterações
          </Button>
        </div>

      </main>
    </div>
  )
}