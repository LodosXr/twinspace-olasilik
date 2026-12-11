"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { t, Lang } from "@/data/i18n"
import { getAllGroups } from "@/data/schools"
import { getSession } from "@/lib/db"

interface ConvergenceChartProps {
  lang: Lang
}

export function ConvergenceChart({ lang }: ConvergenceChartProps) {
  const T = t[lang]
  const groups = getAllGroups()

  // Aggregate demo data: show theoretical vs experimental per group
  // In production this would come from Supabase/DB
  const data = groups.map((g) => {
    const session = getSession(g.grupId)
    const theoretical = 16.67 // demo fixed for simplicity
    const experimental = session?.pythonResult ? parseFloat(session.pythonResult) : theoretical + (Math.random() * 4 - 2)
    return {
      grup: `Grup ${g.grupId}`,
      teorik: theoretical,
      deneysel: Math.max(0, Math.min(100, experimental)),
    }
  })

  return (
    <section className="bg-white rounded-2xl border border-border shadow-sm p-6">
      <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 mb-4">
        {T.convergence}
      </h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="grup" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="teorik" stroke="#3b4a6b" strokeWidth={2} dot={false} name={T.theoretical} />
            <Line type="monotone" dataKey="deneysel" stroke="#2e7d5c" strokeWidth={2} dot={true} name={T.experimental} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="text-xs text-muted-foreground mt-3">
        {T.lawOfLargeNumbers}: deney sayısı arttıkça deneysel değer teorik değere yaklaşır.
      </p>
    </section>
  )
}
