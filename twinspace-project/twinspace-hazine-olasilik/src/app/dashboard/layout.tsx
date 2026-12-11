"use client"

import { useEffect, useState } from "react"
import { getStoredAuth } from "@/lib/auth"
import { Sidebar } from "@/components/Sidebar"
import { TopBar } from "@/components/TopBar"
import { t, Lang } from "@/data/i18n"
import { useRouter } from "next/navigation"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [lang, setLang] = useState<Lang>("tr")
  const [auth, setAuth] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    const stored = getStoredAuth()
    if (!stored) {
      router.push("/giris")
      return
    }
    setAuth(stored)
  }, [router])

  if (!auth) return null

  const T = t[lang]

  return (
    <div className="flex h-screen bg-background">
      <Sidebar lang={lang} setLang={setLang} auth={auth} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar lang={lang} setLang={setLang} auth={auth} />
        <main className="flex-1 overflow-y-auto bg-background p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
