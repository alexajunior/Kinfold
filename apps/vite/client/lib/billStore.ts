import { useSyncExternalStore } from "react"
import type { DetectedBill } from "./billDetect"

const KEY = "kinfold:added-bills"
type Stored = Omit<DetectedBill, "due"> & { due: string | null }

function load(): DetectedBill[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    return (JSON.parse(raw) as Stored[]).map((b) => ({ ...b, due: b.due ? new Date(b.due) : null }))
  } catch {
    return []
  }
}

let bills: DetectedBill[] = typeof window === "undefined" ? [] : load()
const listeners = new Set<() => void>()

function save(next: DetectedBill[]) {
  bills = next
  try {
    localStorage.setItem(KEY, JSON.stringify(next.map((b) => ({ ...b, due: b.due ? b.due.toISOString() : null }))))
  } catch {
    // storage unavailable; keep in memory
  }
  listeners.forEach((l) => l())
}

export function addBills(list: DetectedBill[]) {
  if (list.length) save([...list, ...bills])
}

export function removeBill(id: string) {
  save(bills.filter((b) => b.id !== id))
}

export function useAddedBills() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => {
        listeners.delete(l)
      }
    },
    () => bills,
    () => bills,
  )
}
