"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChallengeItem } from "@/data/groupChallenges"
import { Key, Play, RefreshCw, Speaker, Volume2, VolumeX } from "lucide-react"
import { t, Lang } from "@/data/i18n"
import { percentageError, theoreticalProbability } from "@/lib/probability"

interface TreasureGameStageProps {
  challenge: ChallengeItem
  roundIndex: number
  onRoundComplete: (roundIndex: number, isCorrect: boolean) => void
  lang: Lang
}

export function TreasureGameStage({
  challenge,
  roundIndex,
  onRoundComplete,
  lang,
}: TreasureGameStageProps) {
  const T = t[lang]
  const [guess, setGuess] = useState("")
  const [feedback, setFeedback] = useState({ ok: false, msg: "" })
  const [roundCleared, setRoundCleared] = useState(false)
  const [showItems, setShowItems] = useState(false)
  const [chestOpen, setChestOpen] = useState(false)
  const [score, setScore] = useState(0)
  const [firstTry, setFirstTry] = useState(true)
  const audioCtxRef = useRef<AudioContext | null>(null)

  const items = buildItems(challenge)
  const correctAnswer = Math.round((challenge.t / challenge.n) * 100)

  // Build visual items based on type
  function buildItems(ch: ChallengeItem): Array<{ label: string; icon: string; hit: boolean }> {
    const items: Array<{ label: string; icon: string; hit: boolean }> = []
    if (ch.type === "marble" && ch.a && ch.b) {
      const palette: Record<string, { icon: string; label: string }> = {
        red: { icon: "🔴", label: "Kırmızı" },
        blue: { icon: "🔵", label: "Mavi" },
        green: { icon: "🟢", label: "Yeşil" },
        yellow: { icon: "🟡", label: "Sarı" },
        purple: { icon: "🟣", label: "Mor" },
        apple: { icon: "🍎", label: "Elma" },
        banana: { icon: "🍌", label: "Muz" },
        grape: { icon: "🍇", label: "Üzüm" },
        diamond: { icon: "💎", label: "Elmas" },
        rock: { icon: "🪨", label: "Çakıl" },
        star: { icon: "⭐", label: "Yıldız" },
        cloud: { icon: "☁️", label: "Bulut" },
      }
      const add = (key: string, count: number) => {
        const p = palette[key] || { icon: "⚪", label: key }
        for (let i = 0; i < count; i++) {
          items.push({ label: p.label, icon: p.icon, hit: key === ch.a })
        }
      }
      add(ch.a, ch.ca ?? 0)
      add(ch.b, ch.cb ?? 0)
      if (ch.c && ch.cc) add(ch.c, ch.cc ?? 0)
    } else if (ch.type === "dice" && ch.dice) {
      for (let d = 1; d <= 6; d++) {
        items.push({ label: String(d), icon: `${d}️⃣`, hit: ch.dice.includes(d) })
      }
    } else if (ch.type === "cards" && ch.cards && ch.hits) {
      for (let d = 1; d <= ch.cards; d++) {
        items.push({ label: String(d), icon: "🃏", hit: ch.hits.includes(d) })
      }
    } else if (ch.type === "key") {
      for (let i = 0; i < (ch.keyCa ?? 0); i++) {
        items.push({ label: "Altın", icon: "🗝️", hit: true })
      }
      for (let i = 0; i < (ch.keyCb ?? 0); i++) {
        items.push({ label: "Demir", icon: "🔑", hit: false })
      }
    }
    return items
  }

  const theoretical = theoreticalProbability(challenge.t, challenge.n)

  const handleCheck = () => {
    const g = parseInt(guess, 10)
    if (isNaN(g)) return
    if (g === correctAnswer) {
      setRoundCleared(true)
      setChestOpen(true)
      setFeedback({
        ok: true,
        msg: `${T.correct} (%${correctAnswer}) ${challenge.qEn}`,
      })
      const points = firstTry ? 20 : 10
      setScore(points)
      playTone(660, 0.16, "triangle")
      onRoundComplete(roundIndex, true)
    } else {
      setFirstTry(false)
      setFeedback({
        ok: false,
        msg: `${T.wrong} İstenen: ${challenge.t}, Toplam: ${challenge.n}. Formül: (${challenge.t} ÷ ${challenge.n}) × 100`,
      })
      playTone(190, 0.18, "sawtooth")
    }
  }

  const playTone = useCallback(
    (freq: number, dur: number, type: OscillatorType = "sine") => {
      try {
        const AudioContextConstructor =
          window.AudioContext ||
          (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
        if (!AudioContextConstructor) return
        if (!audioCtxRef.current) audioCtxRef.current = new AudioContextConstructor()
        const osc = audioCtxRef.current.createOscillator()
        const gain = audioCtxRef.current.createGain()
        osc.type = type
        osc.frequency.setValueAtTime(freq, audioCtxRef.current.currentTime)
        gain.gain.setValueAtTime(0.08, audioCtxRef.current.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + dur)
        osc.connect(gain)
        gain.connect(audioCtxRef.current.destination)
        osc.start()
        osc.stop(audioCtxRef.current.currentTime + dur)
      } catch {
        // ignore audio errors
      }
    },
    []
  )

  return (
    <section className="bg-white rounded-2xl border border-border shadow-sm p-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            {lang === "tr" ? `Tur ${roundIndex + 1} / 5 · ${ROUND_TITLE_TR(roundIndex)}` : `Round ${roundIndex + 1} / 5 · ${ROUND_TITLE_EN(roundIndex)}`}
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-0.5">{lang === "tr" ? challenge.q : challenge.qEn}</h2>
        </div>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-4xl shrink-0 transition-all duration-300">
          {chestOpen ? "🔓" : "🔒"}
        </div>
      </div>

      {/* Visual Objects Box */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
          <span>{lang === "tr" ? "Kutunun İçindekiler (Say ve Hesapla):" : "Items in the Chest (Count & Calculate):"}</span>
          <span className="font-bold">{lang === "tr" ? "Toplam" : "Total"}: {challenge.n} nesne</span>
        </div>
        <div
          id="visual-items"
          className={`flex flex-wrap gap-2 pt-1 ${showItems ? "opacity-100 transition-opacity duration-500" : "opacity-0 pointer-events-none"}`}
        >
          {items.map((it, i) => (
            <span
              key={i}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold shadow-sm flex items-center gap-1 transition-all duration-300 ${
                it.hit ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-800"
              } ${showItems ? "pop-in" : ""}`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span>{it.icon}</span>
              <span>{it.label}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Interactive Calculation Controls */}
      <div className="bg-indigo-50/70 border border-indigo-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <label htmlFor="prob-input" className="text-sm font-bold text-indigo-950">
            {T.yourProbability}
          </label>
          <div className="flex items-center gap-2">
            <input
              id="prob-input"
              type="number"
              min="0"
              max="100"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              className="w-20 px-2.5 py-1.5 text-center text-base font-extrabold bg-white border-2 border-indigo-300 rounded-lg text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <span className="text-base font-extrabold text-indigo-900">%</span>
          </div>
        </div>

        <input
          id="prob-slider"
          type="range"
          min="0"
          max="100"
          value={guess || 0}
          onChange={(e) => setGuess(e.target.value)}
          className="w-full accent-indigo-600"
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-indigo-800">
            {lang === "tr" ? "İpucu Formülü:" : "Hint Formula:"}{" "}
            <code className="bg-white/80 px-2 py-0.5 rounded border border-indigo-200 font-semibold">
              (İstenen Sayı ÷ Toplam Sayı) × 100
            </code>
          </div>
          <div className="flex gap-2 w-full sm:w-auto">
            <button
              id="check-answer-btn"
              onClick={handleCheck}
              disabled={roundCleared}
              className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition flex items-center justify-center gap-1.5 ${
                roundCleared ? "bg-slate-300 cursor-not-allowed" : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              <Key className="w-4 h-4" /> {T.checkAnswer}
            </button>
            <button
              id="next-round-btn"
              disabled={!roundCleared}
              className={`flex-1 sm:flex-initial px-5 py-2.5 rounded-xl text-white text-sm font-bold shadow-sm transition flex items-center justify-center gap-1.5 ${
                roundCleared ? "bg-emerald-600 hover:bg-emerald-700" : "bg-slate-300 cursor-not-allowed"
              }`}
            >
              <Play className="w-4 h-4" /> {T.nextRound}
            </button>
          </div>
        </div>
      </div>

      {/* Feedback */}
      {feedback.msg && (
        <div
          className={`rounded-xl p-4 text-sm font-medium border ${
            feedback.ok
              ? "bg-emerald-50 border-emerald-300 text-emerald-900"
              : "bg-rose-50 border-rose-300 text-rose-900"
          }`}
        >
          <strong>{feedback.ok ? T.correct : T.wrong}</strong> {feedback.msg}
        </div>
      )}

      {/* Audio toggle */}
      <div className="flex justify-end">
        <button
          onClick={() => {}}
          className="px-2 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs flex items-center gap-1"
          title={T.theoretical}
        >
          {audioCtxRef.current ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
        </button>
      </div>
    </section>
  )
}

function ROUND_TITLE_TR(i: number): string {
  const titles = ["Renkli Taşlar", "Altın Anahtarlar", "Zar & Sayı Kartları", "Meyve Sepeti", "Final Sandığı"]
  return titles[i] || ""
}

function ROUND_TITLE_EN(i: number): string {
  const titles = ["Colored Stones", "Golden Keys", "Dice & Number Cards", "Fruit Basket", "Final Chest"]
  return titles[i] || ""
}

// Pop-in animation for items
const style = document.createElement("style")
style.textContent = `
  @keyframes popIn {
    0% { transform: scale(0.8); opacity: 0; }
    100% { transform: scale(1); opacity: 1; }
  }
  .pop-in { animation: popIn 0.4s ease-out forwards; }
`
if (typeof document !== "undefined" && !document.getElementById("treasure-game-styles")) {
  style.id = "treasure-game-styles"
  document.head.appendChild(style)
}
