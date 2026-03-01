import { readFileSync } from "fs"
import { join } from "path"
import { JournalEntry } from "@/lib/types"
import { QUESTIONS } from "@/lib/questions"
import Link from "next/link"
import { PenLine, Calendar } from "lucide-react"

export const dynamic = "force-dynamic"

const MOOD_MAP: Record<number, string> = { 1: "😞", 2: "😕", 3: "😐", 4: "🙂", 5: "😄" }
const MOOD_COLOR: Record<number, string> = {
  1: "border-red-400/30 bg-red-400/5",
  2: "border-orange-400/30 bg-orange-400/5",
  3: "border-yellow-400/30 bg-yellow-400/5",
  4: "border-green-400/30 bg-green-400/5",
  5: "border-cyan-400/30 bg-cyan-400/5",
}

function getEntries(): JournalEntry[] {
  try {
    const raw = readFileSync(join(process.cwd(), "data/entries.json"), "utf-8")
    return JSON.parse(raw).entries ?? []
  } catch { return [] }
}

export default function HistoryPage() {
  const entries = getEntries()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-white text-3xl font-bold">Your Journal</h1>
          <p className="text-slate-500 text-sm mt-1">{entries.length} {entries.length === 1 ? "entry" : "entries"}</p>
        </div>
        <Link href="/" className="flex items-center gap-2 px-4 py-2 rounded-lg border border-cyan-400/40 bg-cyan-400/10 text-cyan-400 text-sm font-medium hover:bg-cyan-400/20 transition-colors">
          <PenLine className="w-4 h-4" /> New Entry
        </Link>
      </div>

      {entries.length === 0 && (
        <div className="text-center py-20 text-slate-600">
          <Calendar className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No entries yet. Start your first one!</p>
        </div>
      )}

      {entries.map(entry => (
        <div key={entry.id} className={`border rounded-xl p-5 space-y-4 ${MOOD_COLOR[entry.mood]}`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-white font-semibold">
                {new Date(entry.createdAt).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </div>
              <div className="text-slate-500 text-xs mt-0.5">
                {new Date(entry.createdAt).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
              </div>
            </div>
            <span className="text-3xl">{MOOD_MAP[entry.mood]}</span>
          </div>
          <div className="space-y-3">
            {QUESTIONS.map(q => entry.answers[q.key as keyof typeof entry.answers] && (
              <div key={q.key}>
                <div className="text-slate-400 text-xs mb-1">{q.icon} {q.label}</div>
                <div className="text-slate-200 text-sm leading-relaxed">{entry.answers[q.key as keyof typeof entry.answers]}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
