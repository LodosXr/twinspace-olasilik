"use client"

import { ChallengeItem } from "@/data/groupChallenges"
import { t, Lang } from "@/data/i18n"
import { Copy, Download, Play } from "lucide-react"

interface PythonCodeStudioProps {
  challenge: ChallengeItem
  pythonResult: string | null
  onResultChange: (result: string) => void
  lang: Lang
}

const PY_CODE = `import random

# Olasılık Hesaplayıcı - Basit Sürüm
# ÖĞRENCİ TALİMATI:
# 1. Bu dosyayı bilgisayarına kaydet (hesapla.py)
# 2. Sadece aşağıdaki iki sayıyı değiştir:
#    - istenen: kaç sonuç isteniyor? (örnek: zarın 6'sı = 1)
#    - toplam: toplam kaç sonuç var? (örnek: zarın 6 yüzü = 6)
# 3. Programı çalıştır.
# 4. Oluşan sonuc.txt dosyasındaki "Deney" değerini TwinSpace'e gir.

istenen = {fav}
toplam = {tot}

deney = 1000
teorik = (istenen / toplam) * 100
basari = 0

for i in range(deney):
    sonuc = random.randint(1, toplam)
    if sonuc == istenen:
        basari = basari + 1

deneysel = (basari / deney) * 100

print("Teorik: %" + str(round(teorik, 2)))
print("Deney: %" + str(round(deneysel, 2)))
print("Basari: " + str(basari) + " / " + str(deney))

with open("sonuc.txt", "w", encoding="utf-8") as dosya:
    dosya.write("Teorik: %" + str(round(teorik, 2)) + "\\n")
    dosya.write("Deney: %" + str(round(deneysel, 2)) + "\\n")
    dosya.write("Basari: " + str(basari) + " / " + str(deney) + "\\n")

print("")
print("Bitti! sonuc.txt dosyasi olustu.")`

export function PythonCodeStudio({
  challenge,
  pythonResult,
  onResultChange,
  lang,
}: PythonCodeStudioProps) {
  const T = t[lang]
  const theoretical = Math.round((challenge.t / challenge.n) * 100)
  const code = PY_CODE.replace("{fav}", String(challenge.t)).replace("{tot}", String(challenge.n))

  const handleDownload = () => {
    const blob = new Blob([code], { type: "text/x-python" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "hesapla.py"
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
  }

  return (
    <section className="bg-slate-900 text-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400">
            {T.pythonTitle}
          </h3>
          <p className="text-xs text-slate-400">{T.pythonDesc}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleCopy} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-2 transition">
            <Copy className="w-3.5 h-3.5" /> {T.pythonDesc}
          </button>
          <button onClick={handleDownload} className="px-3 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs flex items-center gap-2 transition">
            <Download className="w-3.5 h-3.5" /> {T.downloadPy}
          </button>
        </div>
      </div>

      <pre className="text-[11px] leading-relaxed overflow-x-auto bg-slate-950 p-4 rounded-lg border border-slate-700">{code}</pre>

      <div className="pt-3 border-t border-slate-700/50">
        <label className="block text-xs font-medium text-slate-300 mb-2">
          {T.pasteResult}
        </label>
        <input
          value={pythonResult ?? ""}
          onChange={(e) => onResultChange(e.target.value)}
          placeholder="örnek: 16.45"
          className="w-full px-3 py-2 border border-slate-700 rounded-lg text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none bg-slate-800 text-slate-100"
        />
        <p className="text-[11px] text-slate-500 mt-2">
          Python'u çalıştırdıktan sonra "sonuc.txt" dosyasındaki deney sonucunu girin.
        </p>
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => {
            alert(
              lang === "tr"
                ? "Kodu kopyalayın, bilgisayarınızda Python ile çalıştırın. Çıktıyı sonuc.txt olarak kaydedin."
                : "Copy the code, run it with Python on your computer. Save the output as sonuc.txt."
            )
          }}
          className="px-3 py-2 text-xs text-slate-400 hover:text-white transition underline"
        >
          <Play className="w-3.5 h-3.5 mr-1" /> {T.runPy}
        </button>
      </div>
    </section>
  )
}
