import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, Camera, Loader2, Save } from "lucide-react"

import { Button } from "../../../components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card"
import { Input } from "../../../components/ui/input"
import { Label } from "../../../components/ui/label"

import { profileService } from "../services/profileService"

export function ProfileEditPage() {
  const navigate = useNavigate()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)

  const [height, setHeight] = useState<string>("")
  const [gender, setGender] = useState<string>("")

  const [avatarUrl, setAvatarUrl] = useState<string | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  useEffect(() => {
    loadProfile()
  }, [])

  async function loadProfile() {
    try {
      const profile = await profileService.getProfile()
      if (!profile) return

      setHeight(profile.height?.toString() ?? "")
      setGender(profile.gender ?? "")
      setAvatarUrl(profile.avatar_url)
    } finally {
      setIsLoading(false)
    }
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return

    setSelectedFile(file)
    setPreviewUrl(URL.createObjectURL(file))
  }

  async function handleSave() {
    setIsSaving(true)

    try {
      let finalAvatarUrl = avatarUrl

      if (selectedFile) {
        finalAvatarUrl = await profileService.uploadAvatar(selectedFile)
      }

      await profileService.updateProfile({
        height: height ? Number(height) : undefined,
        gender: gender || undefined,
        avatar_url: finalAvatarUrl,
      })

      navigate("/profile")
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="animate-spin w-6 h-6 text-[var(--color-primary)]" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col">

      {/* Header */}
      <header className="flex items-center gap-3 px-4 py-4 border-b border-[var(--color-border)]">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft className="w-5 h-5 text-[var(--color-muted)]" />
        </button>
        <h1 className="text-base font-semibold">Editar Perfil</h1>
      </header>

      <main className="flex-1 p-4 pb-32 space-y-6">

        {/* Avatar */}
        <Card>
          <CardContent className="flex flex-col items-center gap-4 pt-6">
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative cursor-pointer"
            >
              <div className="w-28 h-28 rounded-full overflow-hidden border border-[var(--color-border)] bg-[var(--color-card)] flex items-center justify-center">
                {previewUrl || avatarUrl ? (
                  <img
                    src={previewUrl || avatarUrl!}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-sm text-[var(--color-muted)]">
                    Foto
                  </span>
                )}
              </div>

              <div className="absolute bottom-0 right-0 bg-[var(--color-primary)] text-white p-2 rounded-full">
                <Camera size={14} />
              </div>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </CardContent>
        </Card>

        {/* Dados */}
        <Card>
          <CardHeader>
            <CardTitle>Informações</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="space-y-1">
              <Label>Altura (cm)</Label>
              <Input
                type="number"
                value={height}
                onChange={e => setHeight(e.target.value)}
              />
            </div>

            <div className="space-y-1">
              <Label>Gênero</Label>
              <select
                value={gender}
                onChange={e => setGender(e.target.value)}
                className="h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-card)] px-3 text-sm"
              >
                <option value="">Selecione</option>
                <option value="Masculino">Masculino</option>
                <option value="Feminino">Feminino</option>
                <option value="Outro">Outro</option>
              </select>
            </div>
          </CardContent>
        </Card>

        <Button onClick={handleSave} disabled={isSaving} className="w-full">
          {isSaving
            ? <Loader2 className="animate-spin mr-2" />
            : <Save size={16} className="mr-2" />
          }
          Salvar
        </Button>
      </main>
    </div>
  )
}
