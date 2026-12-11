"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { CertificateCanvas } from "@/components/CertificateCanvas"
import { t, Lang } from "@/data/i18n"
import { ArrowLeft } from "lucide-react"

export default function SertifikaPage() {
  const params = useParams<{ kod: string }>()
  const [lang, setLang] = useState<Lang>("tr")
  const T = t[lang]

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div className="flex items-center justify-between mb-6 w-full max-w-2xl">
        <div>
          <Link
            href="/dashboard"
            className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3 h-3" /> Geri
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">{T.certificate}</h1>
          <p className="text-sm text-muted-foreground">
            Doğrulama kodlu Mini Başarı Sertifikası
          </p>
        </div>
      </div>

      <CertificateCanvas
        grupId={Number(params.kod.replace(/[^0-9]/g, "")) || 1}
        schoolName={params.kod}
        lang={lang}
      />
    </div>
  )
}
