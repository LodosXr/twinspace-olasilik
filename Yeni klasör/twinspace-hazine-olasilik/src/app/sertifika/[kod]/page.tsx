"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import { CertificateCanvas } from "@/components/CertificateCanvas"
import { ArrowLeft } from "lucide-react"
import { t, Lang } from "@/data/i18n"

export default function SertifikaPage() {
  const params = useParams<{ kod: string }>()
  const [lang, setLang] = useState<Lang>("tr")
  const T = t[lang]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{T.certificate}</h1>
          <p className="text-sm text-muted-foreground">Doğrulama kodlu Mini Başarı Sertifikası</p>
        </div>
        <button
          onClick={() => window.history.back()}
          className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-secondary transition flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> {T.backToHub}
        </button>
      </div>

      <CertificateCanvas
        grupId={Number(params.kod.replace(/[^0-9]/g, "")) || 1}
        schoolName={params.kod}
        lang={lang}
      />
    </div>
  )
}
