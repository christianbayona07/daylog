"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { QUESTIONS } from "@/lib/questions"
import { Mood } from "@/lib/types"
import { Send, Smile } from "lucide-react"

const MOODS: { value: Mood; emoji: string; label: string; color: string }[] = [
  { value: 1, emoji: "😞", label: "Rough", color: "border-red-400 bg-red-400/10 text-red-400" },
  { value: 2, emoji: "😕", label: "Meh", color: "border-orange-400 bg-orange-400/10 text-orange-400" },
  { value: 3, emoji: "😐", label: "Okay", color: "border-yellow-400 bg-yellow-400/10 text-yellow-400" },
  { value: 4, emoji: "🙂", label: "Good", color: "border-green-400 bg-green-400/10 text-green-400" },
  { value: 5, emoji: "😄", label: "Great", color: "border-cyan-400 bg-cyan-400/10 text-cyan-400" },
]

export default function NewEntry() {
  const router = useRouter()
  const [mood, setMood] = useState<Mood | null>(null)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)

  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
  const allFilled = mood && QUESTIONS.every(q => answers[q.key]?.trim())

  const handleSubmit = async () => {
    if (!allFilled) return
    setSubmitting(true)
    await fetch("/api/entries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mood, answers }),
    })
    setDone(true)
    setTimeout(() => router.push("/history"), 1500)
  }

  if (done) return (
    <div className="text-center py-20">
      <div className="text-5xl mb-4">✨</div>
      <h2 className="text-white text-2xl font-bold mb-2">Entry saved!</h2>
      <p className="text-slate-400">Taking you to your journal...</p>
    </div>
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-slate-500 text-sm mb-1">{today}</p>
        <h1 className="text-white text-3xl font-bold">How was your day?</h1>
      </div>

      {/* Mood */}
      <div className="bg-[#0f0f1a] border border-[#1a1a2e] rounded-xl p-5 space-y-3">
        <div className="flex items-center gap-2 text-slate-400 text-sm">
          <Smile className="w-4 h-4" /> Overall mood
        </div>
        <div className="flex gap-3">
          {MOODS.map(m => (
            <button
              key={m.value}
              onClick={() => setMood(m.value)}
              className={`flex-1 flex flex-col items-center gap-1 py-3 rounded-lg border-2 transition-all ${
                mood === m.value ? m.color : "border-[#1a1a2e] hover:border-slate-600"
              }`}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-xs font-medium">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Questions */}
      {QUESTIONS.map(q => (
        <div key={q.key} className="bg-[#0f0f1a] border border-[#1a1a2e] rounded-xl p-5 space-y-3">
          <label className="text-white font-medium flex items-center gap-2">
            <span>{q.icon}</span> {q.label}
          </label>
          <textarea
            value={answers[q.key] ?? ""}
            onChange={e => setAnswers(prev => ({ ...prev, [q.key]: e.target.value }))}
            placeholder={q.placeholder}
            rows={3}
            className="w-full bg-[#0a0a0f] border border-[#1a1a2e] rounded-lg px-4 py-3 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-cyan-400/40 resize-none transition-colors"
          />
        </div>
      ))}

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={!allFilled || submitting}
        className="w-full py-4 rounded-xl border border-cyan-400/40 bg-cyan-400/10 text-cyan-400 font-semibold flex items-center justify-center gap-2 hover:bg-cyan-400/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <Send className="w-4 h-4" />
        {submitting ? "Saving..." : "Save Entry"}
      </button>
    </div>
  )
}
