"use client"

import { useState } from "react"
import { useRouter, usePathname } from "next/navigation"
import { t, Lang } from "@/data/i18n"
import { Globe } from "lucide-react"

export function LangToggle() {
  const [lang, setLang] = useState<Lang>("tr")
  const router = useRouter()
  const pathname = usePathname()

  const switchLang = (next: Lang) => {
    setLang(next)
    // Simple client-side language toggle without page reload for demo
    // In production, use next-i18next or similar
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang: next } }))
  }

  return (
    <div className="flex items-center gap-1">
      {["tr", "en"].map((l) => (
        <button
          key={l}
          onClick={() => switchLang(l as Lang)}
          className={`px-2.5 py-1 rounded text-xs font-medium transition ${
            lang === l
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-accent"
          }`}
        >
          <Globe className="w-3 h-3 mr-1" />
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}
