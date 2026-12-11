"use client"

import Link from "next/link"
import { getSchoolByGroup } from "@/data/schools"
import { t, Lang } from "@/data/i18n"
import { MoreHorizontal } from "lucide-react"

interface SchoolsHubGridProps {
  groups: Array<{ grupId: number; schoolId: number; schoolName: string; color: string }>
  lang: Lang
}

export function SchoolsHubGrid({ groups, lang }: SchoolsHubGridProps) {
  const T = t[lang]
  const schoolsMap: Record<number, { name: string; groups: number[]; color: string }> = {
    1: { name: "Okul 1", groups: [1, 2, 3], color: "border-indigo-200 bg-indigo-50/40" },
    2: { name: "Okul 2", groups: [4, 5, 6], color: "border-sky-200 bg-sky-50/40" },
    3: { name: "Okul 3", groups: [7, 8, 9], color: "border-emerald-200 bg-emerald-50/40" },
    4: { name: "Okul 4", groups: [10, 11, 12], color: "border-amber-200 bg-amber-50/40" },
    5: { name: "Okul 5", groups: [13, 14], color: "border-rose-200 bg-rose-50/40" },
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {Object.entries(schoolsMap).map(([id, school]) => (
        <div key={id} className={`${school.color} rounded-xl p-3 space-y-2 border`}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold">{school.name}</span>
            <span className="text-[10px] font-semibold text-muted-foreground">
              {school.groups.length} {T.groups}
            </span>
          </div>
          <div className="space-y-1">
            {school.groups.map((gId) => (
              <Link
                key={gId}
                href={`/study/${gId}`}
                className="flex items-center justify-between px-2.5 py-2 rounded-lg border border-transparent text-xs font-semibold hover:bg-secondary transition"
              >
                <span>Grup {gId}</span>
                <MoreHorizontal className="w-3 h-3 text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
