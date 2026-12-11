"use client"

import { useEffect, useRef, useState } from "react"
import { t, Lang } from "@/data/i18n"
import { Download, Printer } from "lucide-react"

interface CertificateCanvasProps {
  grupId: number
  schoolName: string
  lang: Lang
}

export function CertificateCanvas({ grupId, schoolName, lang }: CertificateCanvasProps) {
  const T = t[lang]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [code, setCode] = useState("")
  const [date, setDate] = useState("")

  useEffect(() => {
    const d = new Date()
    setDate(d.toLocaleDateString(lang === "tr" ? "tr-TR" : "en-US"))
    setCode(`TP-${grupId}-${Math.floor(1000 + Math.random() * 9000)}`)
  }, [grupId, lang])

  const handleDownloadPNG = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement("a")
    link.download = `sertifika-${code}.png`
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <div
        className="relative bg-white p-8 sm:p-12 rounded-2xl border-4 border-double border-indigo-600 shadow-2xl max-w-2xl w-full"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase tracking-wider">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            TwinSpace Olasılık Atölyesi
          </div>
        </div>

        <div className="border-4 border-double border-indigo-600 rounded-xl p-6 bg-gradient-to-br from-indigo-50 via-white to-amber-50 text-center space-y-3">
          <div className="text-xl sm:text-2xl font-extrabold text-slate-900">
            BAŞARI SERTİFİKASI
          </div>
          <p className="text-xs text-slate-600">
            Bu belge, aşağıdaki grubun "Hazine Sandığı Olasılık Hesaplama" görevlerini başarıyla tamamladığını kanıtlar:
          </p>
          <div className="text-xl font-bold text-indigo-700 underline decoration-amber-400 decoration-2 underline-offset-4">
            {schoolName} · Grup {grupId}
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2 text-xs">
            <div className="bg-white/90 border border-slate-200 rounded-lg p-2">
              <div className="text-slate-500">Açılan Sandık</div>
              <div className="font-bold text-emerald-700">5 / 5</div>
            </div>
            <div className="bg-white/90 border border-slate-200 rounded-lg p-2">
              <div className="text-slate-500">Toplam Puan</div>
              <div className="font-bold text-indigo-700">100 Puan</div>
            </div>
            <div className="bg-white/90 border border-slate-200 rounded-lg p-2">
              <div className="text-slate-500">İlk Deneme Başarısı</div>
              <div className="font-bold text-amber-600">%100</div>
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 border-t border-slate-200">
            <span>Tarih: {date}</span>
            <span className="mono font-bold text-indigo-800 bg-indigo-100 px-2 py-0.5 rounded">
              Doğrulama Kodu: {code}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button onClick={handleDownloadPNG} className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center gap-2 transition">
          <Download className="w-4 h-4" /> {T.downloadCertificate}
        </button>
        <button onClick={handlePrint} className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold flex items-center gap-2 transition">
          <Printer className="w-4 h-4" /> {T.printCertificate}
        </button>
      </div>
    </div>
  )
}
