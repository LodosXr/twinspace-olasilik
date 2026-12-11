export interface ParsedResult {
  theoretical: string | null
  experimental: string | null
  successes: string | null
  valid: boolean
  error: string | null
}

export function parseSonucTxt(content: string): ParsedResult {
  const lines = content.split(/\r?\n/).filter((l) => l.trim().length > 0)
  const theoreticalLine = lines.find((l) => l.startsWith("Teorik:"))
  const deneyLine = lines.find((l) => l.startsWith("Deney:"))
  const basariLine = lines.find((l) => l.startsWith("Basari:"))

  const theoretical = theoreticalLine ? theoreticalLine.split(":")[1]?.trim().replace("%", "") : null
  const experimental = deneyLine ? deneyLine.split(":")[1]?.trim().replace("%", "") : null
  const successes = basariLine ? basariLine.split(":")[1]?.trim().split("/")[0]?.trim() : null

  const valid = theoretical !== null && experimental !== null && successes !== null

  return {
    theoretical,
    experimental,
    successes,
    valid,
    error: valid ? null : "sonuc.txt dosyası içinde 'Teorik:', 'Deney:' ve 'Basari:' satırları bulunamadı.",
  }
}
