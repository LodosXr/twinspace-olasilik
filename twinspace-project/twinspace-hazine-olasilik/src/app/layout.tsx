import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TwinSpace — Hazine Sandığı Olasılık & Kodlama",
  description: "5 Okul · 14 Grup · Olasılık & Kodlama (Scratch + Python) TwinSpace Projesi",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className="h-full">
      <body className="h-full">
        <div className="flex flex-col h-full">{children}</div>
      </body>
    </html>
  )
}
