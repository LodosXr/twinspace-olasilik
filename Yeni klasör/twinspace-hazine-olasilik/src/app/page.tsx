"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { getStoredAuth } from "@/lib/auth"

export default function RootPage() {
  const router = useRouter()

  useEffect(() => {
    const stored = getStoredAuth()
    if (stored) {
      router.push("/dashboard")
    } else {
      router.push("/giris")
    }
  }, [router])

  return null
}
