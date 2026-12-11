"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { getGroupChallenge } from "@/data/groupChallenges"
import { getSession, saveSession } from "@/lib/db"
import { TreasureGameStage } from "@/components/TreasureGameStage"
import { ScratchBlockVisual } from "@/components/ScratchBlockVisual"
import { PythonCodeStudio } from "@/components/PythonCodeStudio"
import { t, Lang } from "@/data/i18n"
import { Award, ArrowLeft, Layers } from "lucide-react"

export default function StudyoPage() {
  const params = useParams()
  const router = useRouter()
  const [lang, setLang] = useState<Lang>("tr")
  const [challenge, setChallenge] = useState<any>(null)
  const [round, setRound] = useState(0)
  const [scratchLink, setScratchLink] = useState("")
  const [pythonResult, setPythonResult] = useState("")
  const [completedRounds, setCompletedRounds] = useState<number[]>([])
  const [certificateReady, setCertificateReady] = useState(false)
  const [statusMsg, setStatusMsg] = useState("")
  const T = t[lang]

  useEffect(() => {
    const gid = Number(params.grupId)
    const ch = getGroupChallenge(gid)
    if (!ch) {
      router.push("/dashboard")
      return
    }
    setChallenge(ch)

    const saved = getSession(gid)
    if (saved) {
      setRound(saved.round ?? 0)
      setScratchLink(saved.scratchLink ?? "")
      setPythonResult(saved.pythonResult ?? "")
      setCompletedRounds(saved.round > 0 ? Array.from({ length: saved.round }, (_, i) => i) : [])
      if (saved.round >= 5) setCertificateReady(true)
    } else {
      saveSession(gid, {
        grupId: gid,
        schoolId: ch.schoolId,
        schoolName: ch.schoolName,
        round: 0,
        score: 0,
        firstTryWins: 0,
        finished: false,
      })
    }
  }, [params.grupId, router])

  const handleRoundComplete = (roundIndex: number, isCorrect: boolean) => {
    if (!isCorrect) return
    const newRound = round + 1
    setRound(newRound)
    setCompletedRounds([...completedRounds, roundIndex])
    saveSession(Number(params.grupId), {
      round: newRound,
      scratchLink,
      pythonResult,
    })
    if (newRound >= 5) {
      setCertificateReady(true)
      setStatusMsg(T.certificateReady || "Sertifika Hazır!")
    }
  }

  const handleScratchChange = (link: string) => {
    setScratchLink(link)
    saveSession(Number(params.grupId), { scratchLink: link })
  }

  const handlePythonChange = (result: string) => {
    setPythonResult(result)
    saveSession(Number(params.grupId), { pythonResult: result })
  }

  const ch = challenge
  if (!ch) return null

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <Link
            href="/dashboard"
            className="text-sm text-muted-foreground hover:text-primary transition flex items-center gap-1 mb-1"
          >
            <ArrowLeft className="w-3 h-3" /> Geri
          </Link>
          <h1 className="text-2xl font-bold text-slate-900">
            {ch.schoolName} · Grup {ch.grupId}
          </h1>
          <p className="text-sm text-muted-foreground">
            {T.round || "Tur"} {round} / 5
          </p>
        </div>
        <div className="flex gap-2">
          {certificateReady && (
            <Link
              href={`/dashboard/sertifika/demo-${ch.grupId}`}
              className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-semibold flex items-center gap-2 hover:bg-emerald-700 transition"
            >
              <Award className="w-4 h-4" /> {T.certificate || "Sertifikamı Al"}
            </Link>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-2 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition ${
              completedRounds.includes(i)
                ? "bg-emerald-600 text-white"
                : i === round
                ? "bg-indigo-600 text-white ring-2 ring-indigo-200"
                : "bg-slate-200 text-slate-500"
            }`}
          >
            {completedRounds.includes(i) ? "✓" : i + 1}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 space-y-6">
          <TreasureGameStage
            challenge={ch.rounds[round]}
            roundIndex={round}
            onRoundComplete={handleRoundComplete}
            lang={lang}
          />
          {statusMsg && (
            <div className="rounded-lg bg-emerald-50 p-3 text-xs text-emerald-700 border border-emerald-100">
              {statusMsg}
            </div>
          )}
        </div>
        <div className="lg:col-span-4 space-y-6">
          <ScratchBlockVisual
            challenge={ch.rounds[round]}
            scratchLink={scratchLink}
            onLinkChange={handleScratchChange}
            lang={lang}
          />
          <PythonCodeStudio
            challenge={ch.rounds[round]}
            pythonResult={pythonResult}
            onResultChange={handlePythonChange}
            lang={lang}
          />
        </div>
      </div>
    </div>
  )
}
