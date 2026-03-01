import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Link from "next/link"
import { BookOpen, Clock, PenLine } from "lucide-react"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "DayLog — Daily Journal",
  description: "Your personal daily reflection journal",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen bg-[#0a0a0f]`}>
        <nav className="border-b border-[#1a1a2e] px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <span className="text-white font-bold text-lg">DayLog</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm">
              <PenLine className="w-4 h-4" /> New Entry
            </Link>
            <Link href="/history" className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors text-sm">
              <Clock className="w-4 h-4" /> History
            </Link>
          </div>
        </nav>
        <main className="max-w-2xl mx-auto px-4 py-10">{children}</main>
      </body>
    </html>
  )
}
