"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { ConvergenceChart } from "@/components/ConvergenceChart"
import { getAllGroups } from "@/data/schools"
import { getSession } from "@/lib/db"
import { t, Lang } from "@/data/i18n"
import { Award, BarChart, ArrowLeft, Layers } from "lucide-react"

export default function FinalPage() {
  const router = useRouter()
  const [lang, setLang] = useState<Lang>("tr")
  const [groups, setGroups] = useState<any[]>([])
  const [completed, setCompleted] = useState(0)
  const T = t[lang]

  useEffect(() => {
    const all = getAllGroups()
    let comp = 0
    const enriched = all.map((g) => {
      const s = getSession(g.grupId)
      if (s && s.round >= 5) comp++
      return { ...g, session: s }
    })
    setGroups(enriched)
    setCompleted(comp)
  }, [])

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{T.finalTitle}</h1>
          <p className="text-sm text-muted-foreground">{T.finalSubtitle}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => router.push("/")}
            className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-secondary transition flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> {T.backToHub}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{T.totalGroups}</div>
          <div className="text-2xl font-bold">{groups.length}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{T.groupsCompleted}</div>
          <div className="text-2xl font-bold text-emerald-600">{completed}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {groups.length > 0 ? Math.round((completed / groups.length) * 100) : 0}% tamamlama
          </div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{T.lawOfLargeNumbers}</div>
          <div className="text-2xl font-bold text-indigo-600">14 Grup</div>
        </div>
      </div>

      {/* Chart */}
      <div className="mb-8">
        <ConvergenceChart lang={lang} />
      </div>

      {/* Group Gallery */}
      <div className="mb-8">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
          {T.groups} · Ortak Sergi
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {groups.map((g) => {
            const done = g.session && g.session.round >= 5
            return (
              <div
                key={g.grupId}
                className={`rounded-xl p-3 border text-xs flex flex-col gap-1 ${
                  done
                    ? "bg-emerald-50 border-emerald-200"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-semibold">{g.schoolName}</span>
                  <span className="font-bold">{`Grup ${g.grupId}`}</span>
                </div>
                <div className="flex items-center gap-1 text-[10px]">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className={`w-3 h-3 rounded-full ${
                        g.session?.round && g.session.round > i ? "bg-emerald-500" : "bg-slate-200"
                      }`}
                    />
                  ))}
                </div>
                {done && (
                  <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-600 font-medium">
                    <Award className="w-3 h-3" /> Sertifikalı
                  </div>
                )}
                {!done && (
                  <div className="mt-1 flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                    {g.session?.round || 0}/5
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      <div className="border-t border-border pt-6 text-center text-xs text-muted-foreground">
        eTwinning TwinSpace · Ortak Final Sergisi · Büyük Sayılar Yasası Görselleştirmesi
      </div>
    </div>
  )
}
