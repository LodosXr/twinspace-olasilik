"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Lock, School, ArrowRight, User } from "lucide-react"
import { t, Lang } from "@/data/i18n"
import { loginSchool, loginTeacher, setStoredAuth } from "@/lib/auth"

export default function GirisPage() {
  const router = useRouter()
  const [lang, setLang] = useState<Lang>("tr")
  const [tab, setTab] = useState<"school" | "teacher">("school")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const T = t[lang]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (tab === "school") {
      const user = loginSchool(password)
      if (user) {
        setStoredAuth(user)
        setError("")
        router.push(`/dashboard/study/${user.grupId || 1}`)
      } else {
        setError(T.wrongPassword)
      }
    } else {
      if (password === "ogretmen2026") {
        const user = { role: "teacher", schoolId: null, grupId: null, schoolName: "Öğretmen" }
        setStoredAuth(user)
        setError("")
        router.push("/dashboard/ogretmen")
      } else {
        setError(T.wrongPassword)
      }
    }
  }

  return (
    <div className="flex items-center justify-center min-h-[calc(100vh-140px)] px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <School className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold">{T.title}</h1>
          </div>
          <p className="text-xs text-muted-foreground">{T.subtitle}</p>
        </div>

        <div className="flex gap-1 border-b border-border pb-2">
          <button
            onClick={() => setTab("school")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
              tab === "school"
                ? "border-amber-500 text-amber-700"
                : "border-transparent text-muted-foreground hover:text-muted-foreground"
            }`}
          >
            🏫 Okul Girişi
          </button>
          <button
            onClick={() => setTab("teacher")}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition ${
              tab === "teacher"
                ? "border-indigo-600 text-indigo-700"
                : "border-transparent text-muted-foreground hover:text-muted-foreground"
            }`}
          >
            👨‍🏫 Öğretmen Girişi
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <label className="block text-xs font-medium text-muted-foreground">
            {T.password}
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={T.enterPassword}
            className="w-full px-3 py-2.5 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:outline-none"
          />
          {error && (
            <div className="rounded-lg bg-red-50 p-3 text-xs text-red-700 border border-red-100">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4" /> {T.login}
          </button>
        </form>

        <div className="border-t border-border pt-4 text-center">
          <p className="text-xs text-muted-foreground">
            Okul şifreleri: okul1 … okul5<br />
            Öğretmen şifresi: ogretmen2026
          </p>
        </div>
      </div>
    </div>
  )
}
