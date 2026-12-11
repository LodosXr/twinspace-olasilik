"use client"

import { ChallengeItem } from "@/data/groupChallenges"
import { t, Lang } from "@/data/i18n"
import { Play, Copy, ExternalLink } from "lucide-react"

interface ScratchBlockVisualProps {
  challenge: ChallengeItem
  scratchLink: string | null
  onLinkChange: (link: string) => void
  lang: Lang
}

const SCRATCH_COLORS: Record<string, string> = {
  event: "#FFBF00",
  control: "#FFAB19",
  looks: "#9966FF",
  var: "#FF8C1A",
  op: "#59C059",
  sensing: "#5CB1D6",
}

export function ScratchBlockVisual({
  challenge,
  scratchLink,
  onLinkChange,
  lang,
}: ScratchBlockVisualProps) {
  const T = t[lang]
  const theoretical = Math.round((challenge.t / challenge.n) * 100)

  return (
    <section className="bg-amber-50/60 rounded-2xl border border-amber-200 p-5 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900">
          {T.scratchTitle}
        </h3>
        <span className="text-xs text-amber-700 font-medium">{T.scratchDesc}</span>
      </div>

      {/* Block Stack */}
      <div className="flex flex-col items-start gap-1.5">
        <div className="scratch-block scratch-event">Yeşil bayrağa tıklandığında</div>
        <div className="scratch-block scratch-var">
          istenen = {challenge.t}, toplam = {challenge.n}
        </div>
        <div className="scratch-block scratch-op">
          teorik = (istenen / toplam) * 100 = %{theoretical}
        </div>
        <div className="scratch-block scratch-sensing">
          "{lang === "tr" ? "Kaç deney?" : "How many trials?"}" sor → cevabı "deney" ata
        </div>
        <div className="scratch-block scratch-var">basari = 0</div>
        <div className="scratch-block scratch-control">
          deney kez tekrarla
        </div>
        <div className="scratch-block scratch-control scratch-indent">
          Eğer rastgele(1, toplam) = istenen ise
        </div>
        <div className="scratch-block scratch-var scratch-indent scratch-indent">
          basari = basari + 1
        </div>
        <div className="scratch-block scratch-control scratch-indent">son</div>
        <div className="scratch-block scratch-op">
          deneysel = (basari / deney) * 100
        </div>
        <div className="scratch-block scratch-looks">
          Ekrana "Teorik: %XX" ve "Deney: %XX" yaz
        </div>
      </div>

      <div className="pt-3 border-t border-amber-200/50">
        <label className="block text-xs font-medium text-amber-900 mb-2">
          {lang === "tr" ? "Scratch proje linkinizi yapıştırın:" : "Paste your Scratch project link:"}
        </label>
        <div className="flex gap-2">
          <input
            value={scratchLink ?? ""}
            onChange={(e) => onLinkChange(e.target.value)}
            placeholder="https://scratch.mit.edu/projects/..."
            className="flex-1 px-3 py-2 border border-input rounded-lg text-sm focus:ring-2 focus:ring-amber-500 focus:outline-none"
          />
          <button
            onClick={() => {
              if (!scratchLink) return
              navigator.clipboard.writeText(scratchLink)
            }}
            className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-semibold hover:bg-amber-700 transition flex items-center gap-2"
          >
            <Copy className="w-4 h-4" /> {T.copyLink}
          </button>
        </div>
        <p className="text-[11px] text-amber-600 mt-2">
          7 blok: değişken ayarla, sor–cevapla, rastgele seç, tekrala, eğer/sonra, ekrana yaz.
        </p>
      </div>
    </section>
  )
}

interface scratch-block {
  className: string
  children: string
}

const scratchBlockStyles = `
.scratch-block {
  border-radius: 8px;
  padding: 6px 11px;
  font-size: 0.78rem;
  font-weight: 600;
  color: #fff;
  box-shadow: 0 2px 0 rgba(0,0,0,0.22);
  display: inline-flex;
  align-items: center;
  width: fit-content;
}
.scratch-event { background: #FFBF00; color: #3b2800; }
.scratch-control { background: #FFAB19; color: #3b2200; }
.scratch-looks { background: #9966FF; }
.scratch-var { background: #FF8C1A; }
.scratch-op { background: #59C059; }
.scratch-sensing { background: #5CB1D6; color: #1a3b4d; }
.scratch-indent { margin-left: 18px; }
`

if (typeof document !== "undefined" && !document.getElementById("scratch-block-styles")) {
  const s = document.createElement("style")
  s.id = "scratch-block-styles"
  s.textContent = scratchBlockStyles
  document.head.appendChild(s)
}
