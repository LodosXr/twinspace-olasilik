"use client"

import { useState } from "react"
import Link from "next/link"
import { getAllGroups } from "@/data/schools"
import { getSession } from "@/lib/db"
import { t, Lang } from "@/data/i18n"
import { ShieldCheck, ArrowLeft, FileText, Check } from "lucide-react"

interface RubricItem {
  id: string
  label: string
  checked: boolean
}

const RUBRIC_ITEMS: RubricItem[] = [
  { id: "scratch", label: "Scratch simülatörü çalıştı ve ekranda sonuç göründü", checked: false },
  { id: "python", label: "Python kodu çalıştırıldı ve sonuc.txt dosyası oluşturuldu", checked: false },
  { id: "upload", label: "Sonuç dosyası TwinSpace'e girildi / yüklendi", checked: false },
  { id: "math", label: "Matematik sonucu doğru", checked: false },
  { id: "auth", label: "Öğrenci kendi okul şifresiyle girdi, başka okula müdahale etmedi", checked: false },
]

export default function OgretmenPage() {
  const [lang, setLang] = useState<Lang>("tr")
  const [rubric, setRubric] = useState<RubricItem[]>(RUBRIC_ITEMS)
  const [selectedGrup, setSelectedGrup] = useState<number | null>(null)
  const [approved, setApproved] = useState<boolean>(false)
  const [statusMsg, setStatusMsg] = useState("")
  const T = t[lang]

  const groups = getAllGroups()
  const groupData = groups.map((g) => {
    let done = false
    let scratch = false
    let python = false
    try {
      const raw = localStorage.getItem(`twinspace_hazine_v2_sessions`)
      if (raw) {
        const s = JSON.parse(raw)[String(g.grupId)]
        if (s) {
          done = s.round >= 5
          scratch = !!s.scratchLink
          python = !!s.pythonResult
        }
      }
    } catch {}
    return { ...g, session: { round: done ? 5 : 0, scratchLink: scratch ? "var" : null, pythonResult: python ? "var" : null } }
  })

  const handleToggle = (id: string) => {
    setRubric(rubric.map((r) => (r.id === id ? { ...r, checked: !r.checked } : r)))
  }

  const allChecked = rubric.every((r) => r.checked)

  const handleApprove = () => {
    if (!allChecked || !selectedGrup) return
    setApproved(true)
    setStatusMsg("Öğrenci projesi onaylandı. Sertifika kilidi açıldı.")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-1"
          >
            <ArrowLeft className="w-3 h-3" /> Geri
          </Link>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            {T.teacherPanel}
          </h1>
          <p className="text-sm text-muted-foreground">
            14 grubun ilerlemesini izleyin ve rubrik onayı verin.
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/50 text-xs text-muted-foreground uppercase">
              <th className="p-3">Grup</th>
              <th className="p-3">Okul</th>
              <th className="p-3">Tur</th>
              <th className="p-3">Scratch</th>
              <th className="p-3">Python</th>
              <th className="p-3">Durum</th>
              <th className="p-3">İşlem</th>
            </tr>
          </thead>
          <tbody>
            {groupData.map((g) => {
              const done = g.session && g.session.round >= 5
              return (
                <tr key={g.grupId} className="border-b border-border hover:bg-muted/30 transition">
                  <td className="p-3 font-semibold">{`Grup ${g.grupId}`}</td>
                  <td className="p-3">{g.schoolName}</td>
                  <td className="p-3">{g.session?.round || 0}/5</td>
                  <td className="p-3">
                    {g.session?.scratchLink ? (
                      <span className="text-xs text-emerald-600 flex items-center gap-1">
                        <Check className="w-3 h-3" /> Var
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </td>
                  <td className="p-3">
                    {g.session?.pythonResult ? (
                      <span className="text-xs text-emerald-600 flex items-center gap-1">
                        <FileText className="w-3 h-3" /> Var
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">-</span>
                    )}
                  </td>
                  <td className="p-3">
                    {done ? (
                      <span className="text-xs font-bold text-emerald-600">Tamamlandı</span>
                    ) : (
                      <span className="text-xs text-slate-400">Devam ediyor</span>
                    )}
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => {
                        setSelectedGrup(g.grupId)
                        setApproved(false)
                        setRubric(RUBRIC_ITEMS.map((r) => ({ ...r, checked: false })))
                      }}
                      className="px-3 py-1.5 rounded-lg border border-border text-xs text-slate-600 hover:bg-secondary transition"
                    >
                      Onayla
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {selectedGrup && (
        <div className="max-w-md mx-auto space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4" /> Grup {selectedGrup} — {T.rubricTitle}
            </h3>
            <p className="text-xs text-muted-foreground mb-4">{T.rubricDesc}</p>
            <ul className="space-y-3">
              {rubric.map((r) => (
                <li key={r.id} className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    checked={r.checked}
                    onChange={() => handleToggle(r.id)}
                    className="w-4 h-4 rounded border-border text-primary focus:ring-primary"
                  />
                  <span className="text-sm">{r.label}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setSelectedGrup(null)}
                className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-secondary transition"
              >
                İptal
              </button>
              <button
                onClick={handleApprove}
                disabled={!allChecked}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${
                  allChecked
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {allChecked ? "Onayla" : "Tüm maddeleri işaretleyin"}
              </button>
            </div>
            {approved && (
              <div className="mt-3 p-3 rounded-lg bg-emerald-50 border border-emerald-100 text-xs text-emerald-700 flex items-center gap-2">
                <Check className="w-4 h-4" />
                {statusMsg || "Öğrenci projesi onaylandı. Sertifika kilidi açıldı."}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
