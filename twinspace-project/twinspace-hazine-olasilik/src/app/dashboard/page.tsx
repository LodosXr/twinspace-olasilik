"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { getAllGroups, SCHOOLS } from "@/data/schools"
import { getStoredAuth } from "@/lib/auth"
import { t, Lang } from "@/data/i18n"
import { SchoolsHubGrid } from "@/components/SchoolsHubGrid"
import { GraduationCap } from "lucide-react"

export default function DashboardHome() {
  const [lang, setLang] = useState<Lang>("tr")
  const [groups, setGroups] = useState<any[]>([])
  const [completed, setCompleted] = useState(0)
  const T = t[lang]

  useEffect(() => {
    const all = getAllGroups()
    let comp = 0
    const enriched = all.map((g) => {
      // localStorage demo check
      let compBool = false
      try {
        const raw = localStorage.getItem(`twinspace_hazine_v2_sessions`)
        if (raw) {
          const sessions = JSON.parse(raw)
          const s = sessions[String(g.grupId)]
          if (s && s.round >= 5) compBool = true
        }
      } catch {}
      if (compBool) comp++
      return { ...g, completed: compBool }
    })
    setGroups(enriched)
    setCompleted(comp)
  }, [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            {T.dashboard || "Ana Sayfa"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {T.subtitle || "Hoş geldiniz. Aşağıdan bir gruba geçiş yapabilirsiniz."}
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            href="/dashboard/final"
            className="px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:bg-secondary transition flex items-center gap-2"
          >
            <span className="text-[10px] font-bold uppercase tracking-wider">
              Final Sergisi
            </span>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card p-5">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {T.totalGroups || "Toplam Grup"}
          </div>
          <div className="text-3xl font-bold">{groups.length}</div>
        </div>
        <div className="card p-5">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {T.groupsCompleted || "Sertifika Alan Grup"}
          </div>
          <div className="text-3xl font-bold text-emerald-600">{completed}</div>
          <div className="text-xs text-muted-foreground mt-1">
            {groups.length > 0 ? Math.round((completed / groups.length) * 100) : 0}%
          </div>
        </div>
        <div className="card p-5">
          <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
            {T.schools || "Okul"}
          </div>
          <div className="text-3xl font-bold">{SCHOOLS.length}</div>
        </div>
      </div>

      {/* How it works */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 space-y-4">
          <div className="card p-5">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <GraduationCap className="w-4 h-4" /> {T.howItWorks || "Nasıl Çalışır?"}
            </h3>
            <ol className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">1.</span>
                {T.step1 || "Soru Bankası"}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">2.</span>
                {T.step2 || "Scratch Simülatörü"}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">3.</span>
                {T.step3 || "Python Hesaplayıcı"}
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 font-bold">4.</span>
                {T.step4 || "Sonuç & Sertifika"}
              </li>
            </ol>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="card p-4 h-fit">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              {T.schools || "Okullar"}
            </h4>
            {SCHOOLS.map((s) => (
              <div key={s.id} className="flex items-center gap-2 mb-2 p-2 rounded-lg bg-secondary/50 text-xs">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                <span className="font-medium">{s.name}</span>
                <span className="ml-auto text-[10px] text-muted-foreground">
                  {s.groups.length} Grup
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* School Grid */}
      <div className="card p-5">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
          {T.schoolSelection || "Okul ve Grup Seçin"}
        </h3>
        <SchoolsHubGrid groups={groups} lang={lang} />
      </div>
    </div>
  )
}
