"use client"

import { useState } from "react"
import { t, Lang } from "@/data/i18n"
import { Globe, Sun, Moon, Bell, HelpCircle } from "lucide-react"

interface TopBarProps {
  lang: Lang
  setLang: (l: Lang) => void
  auth: any
}

export function TopBar({ lang, setLang, auth }: TopBarProps) {
  const [theme, setTheme] = useState("light")

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light"
    setTheme(next)
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", next === "dark")
    }
  }

  const T = t[lang]

  return (
    <header className="sticky top-0 z-20 flex h-14 items-center justify-between px-4 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="flex items-center gap-4">
        <button
          className="rounded-md p-2 text-muted-foreground hover:bg-accent"
          aria-label="Open sidebar"
        >
          <span className="sr-only">Open sidebar</span>
          <div className="w-6 h-6 flex flex-col gap-1.5">
            <div className="h-1.5 bg-muted-foreground rounded-sm" />
            <div className="h-1.5 bg-muted-foreground rounded-sm" />
            <div className="h-1.5 bg-muted-foreground rounded-sm" />
          </div>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-amber-500 flex items-center justify-center shadow-sm">
            <svg
              className="w-4 h-4 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight">TwinSpace</h1>
            <p className="text-[10px] text-muted-foreground">
              Olasılık & Kodlama · {auth?.schoolName || ""}
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex flex-col items-end gap-1">
          <span className="text-xs text-muted-foreground">
            {T.liveProgress || "Canlı İlerleme"}
          </span>
          <span className="text-xs font-bold">Grup {auth?.grupId || "—"}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setLang(lang === "tr" ? "en" : "tr")}
            className={`px-2.5 py-1 rounded text-xs font-medium transition ${
              lang === "tr"
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            <Globe className="w-3 h-3 mr-1" />
            {lang.toUpperCase()}
          </button>

          <button
            onClick={toggleTheme}
            className="rounded-md p-2 text-muted-foreground hover:bg-accent"
            aria-label="Toggle theme"
          >
            {theme === "light" ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>

          <button
            className="relative rounded-md p-2 text-muted-foreground hover:bg-accent"
            aria-label="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1 right-1 flex h-1.5 w-1.5 items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-red-500" />
            </span>
          </button>

          <button
            className="rounded-md p-2 text-muted-foreground hover:bg-accent"
            aria-label="Help"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-border bg-secondary text-xs font-medium">
            <span>{auth?.schoolName || "—"}</span>
            <span className="text-muted-foreground">·</span>
            <span>{auth?.role === "teacher" ? "Öğretmen" : "Öğrenci"}</span>
          </div>
        </div>
      </div>
    </header>
  )
}
