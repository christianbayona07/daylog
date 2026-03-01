import { NextResponse } from "next/server"
import { readFileSync, writeFileSync } from "fs"
import { join } from "path"
import { JournalEntry } from "@/lib/types"

export const dynamic = "force-dynamic"
const FILE = join(process.cwd(), "data/entries.json")

function read(): JournalEntry[] {
  try { return JSON.parse(readFileSync(FILE, "utf-8")).entries } catch { return [] }
}
function write(entries: JournalEntry[]) {
  writeFileSync(FILE, JSON.stringify({ entries }, null, 2))
}

export async function GET() {
  return NextResponse.json(read())
}

export async function POST(req: Request) {
  const body = await req.json()
  const entries = read()
  const entry: JournalEntry = {
    id: `entry-${Date.now()}`,
    date: new Date().toLocaleDateString("en-CA"),
    createdAt: new Date().toISOString(),
    ...body,
  }
  entries.unshift(entry)
  write(entries)
  return NextResponse.json(entry, { status: 201 })
}
