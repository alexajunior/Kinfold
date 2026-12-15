import { USD_RATES } from "./currencies"

export type DetectedBill = {
  id: string
  title: string
  detail: string
  source: "Outlook inbox" | "Google Calendar" | "Outlook Calendar"
  amount: { value: number; code: string } | null
  due: Date | null
  link: string | null
}

const KEYWORDS = /\b(bill|invoice|statement|payment|pay now|amount due|due date|due on|due by|overdue|fees?|tuition|premium|rent|renewal|subscription|instal?lment|emi|minimum due|balance due|receipt)\b/i

const SYMBOLS: [RegExp, string][] = [
  [/R\$\s?([\d,]+(?:\.\d{1,2})?)/, "BRL"],
  [/C\$\s?([\d,]+(?:\.\d{1,2})?)/, "CAD"],
  [/A\$\s?([\d,]+(?:\.\d{1,2})?)/, "AUD"],
  [/€\s?([\d.,]+)/, "EUR"],
  [/£\s?([\d,]+(?:\.\d{1,2})?)/, "GBP"],
  [/₹\s?([\d,]+(?:\.\d{1,2})?)/, "INR"],
  [/\bRs\.?\s?([\d,]+(?:\.\d{1,2})?)/i, "INR"],
  [/₱\s?([\d,]+(?:\.\d{1,2})?)/, "PHP"],
  [/₦\s?([\d,]+(?:\.\d{1,2})?)/, "NGN"],
  [/¥\s?([\d,]+)/, "JPY"],
  [/\$\s?([\d,]+(?:\.\d{1,2})?)/, "USD"],
]

function parseNumber(raw: string) {
  const n = Number(raw.replace(/,/g, ""))
  return Number.isFinite(n) && n > 0 ? n : null
}

export function findAmount(text: string): DetectedBill["amount"] {
  const codeMatch = text.match(/\b([A-Z]{3})\s?([\d,]+(?:\.\d{1,2})?)\b/)
  if (codeMatch && codeMatch[1] in USD_RATES) {
    const value = parseNumber(codeMatch[2])
    if (value) return { value, code: codeMatch[1] }
  }
  for (const [re, code] of SYMBOLS) {
    const m = text.match(re)
    if (m) {
      const value = parseNumber(m[1])
      if (value) return { value, code }
    }
  }
  return null
}

const MONTHS = "jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec"

export function findDueDate(text: string, fallbackYear: number): Date | null {
  const re = new RegExp(`due\\s*(?:on|by|date)?[:\\s]*(?:(\\d{1,2})\\s+(${MONTHS})[a-z]*|(${MONTHS})[a-z]*\\.?\\s+(\\d{1,2}))`, "i")
  const m = text.match(re)
  if (!m) return null
  const day = Number(m[1] ?? m[4])
  const mon = (m[2] ?? m[3]).slice(0, 3).toLowerCase()
  const idx = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"].indexOf(mon)
  if (idx < 0 || !day) return null
  return new Date(fallbackYear, idx, day)
}

export function looksLikeBill(text: string) {
  return KEYWORDS.test(text)
}
