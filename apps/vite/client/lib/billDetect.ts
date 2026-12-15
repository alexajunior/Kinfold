import { USD_RATES } from "./currencies"

export type DetectedBill = {
  id: string
  title: string
  detail: string
  source: string
  amount: { value: number; code: string } | null
  due: Date | null
  link: string | null
}

const KEYWORDS = /\b(bill|invoice|statement|payment|pay|paid|amount due|due|overdue|fees?|tuition|premium|rent|renewal|subscription|instal?lment|emi|minimum|balance|receipt|salary|electricity|water|internet)\b/i

const SYMBOLS: [RegExp, string][] = [
  [/R\$\s?([\d,]+(?:\.\d{1,2})?)/, "BRL"],
  [/C\$\s?([\d,]+(?:\.\d{1,2})?)/, "CAD"],
  [/A\$\s?([\d,]+(?:\.\d{1,2})?)/, "AUD"],
  [/€\s?([\d,]+(?:\.\d{1,2})?)/, "EUR"],
  [/£\s?([\d,]+(?:\.\d{1,2})?)/, "GBP"],
  [/₹\s?([\d,]+(?:\.\d{1,2})?)/, "INR"],
  [/\b(?:Rs|INR)\.?\s?([\d,]+(?:\.\d{1,2})?)/i, "INR"],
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
  for (const m of text.matchAll(/\b([A-Z]{3})\s?([\d,]+(?:\.\d{1,2})?)/g)) {
    if (m[1] in USD_RATES) {
      const value = parseNumber(m[2])
      if (value) return { value, code: m[1] }
    }
  }
  for (const m of text.matchAll(/([\d,]+(?:\.\d{1,2})?)\s?([A-Z]{3})\b/g)) {
    if (m[2] in USD_RATES) {
      const value = parseNumber(m[1])
      if (value) return { value, code: m[2] }
    }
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

const MONTH_NAMES = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
const MONTHS = "jan|feb|mar|apr|may|jun|jul|aug|sep|sept|oct|nov|dec"

export function findDueDate(text: string, fallbackYear: number): Date | null {
  const re = new RegExp(`(?:due|by|before|on|pay|deadline)\\s*(?:on|by|date)?[:\\s]*(?:(\\d{1,2})(?:st|nd|rd|th)?\\s+(${MONTHS})[a-z]*|(${MONTHS})[a-z]*\\.?\\s+(\\d{1,2}))`, "i")
  const m = text.match(re)
  if (m) {
    const day = Number(m[1] ?? m[4])
    const idx = MONTH_NAMES.indexOf((m[2] ?? m[3]).slice(0, 3).toLowerCase())
    if (idx >= 0 && day) return new Date(fallbackYear, idx, day)
  }
  const iso = text.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/)
  if (iso) return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]))
  return null
}

export function looksLikeBill(text: string) {
  return KEYWORDS.test(text)
}

let counter = 0
export const newId = (prefix: string) => `${prefix}-${Date.now().toString(36)}-${(counter++).toString(36)}`

/** Parse a WhatsApp "Export chat" .txt file into bill candidates. */
export function parseWhatsAppExport(text: string): DetectedBill[] {
  const lineRe = /^\[?(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s?(?:[AaPp]\.?[Mm]\.?)?)\]?\s*[-–]?\s*([^:]{1,40}):\s(.*)$/
  const messages: { sender: string; body: string }[] = []
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.replace(/[‎‏]/g, "")
    const m = line.match(lineRe)
    if (m) messages.push({ sender: m[3].trim(), body: m[4] })
    else if (messages.length && line.trim()) messages[messages.length - 1].body += ` ${line.trim()}`
  }
  const year = new Date().getFullYear()
  return messages
    .filter((msg) => looksLikeBill(msg.body) && findAmount(msg.body))
    .map((msg) => ({
      id: newId("wa"),
      title: msg.body.length > 80 ? `${msg.body.slice(0, 80)}…` : msg.body,
      detail: `From ${msg.sender} on WhatsApp`,
      source: "WhatsApp",
      amount: findAmount(msg.body),
      due: findDueDate(msg.body, year),
      link: null,
    }))
}

/** Parse pasted text (SMS alerts, email bodies). Each blank-line or line-separated block is checked. */
export function parsePastedText(text: string, source: string, detail: string): DetectedBill[] {
  const blocks = text.split(/\n\s*\n/).length > 1 ? text.split(/\n\s*\n/) : text.split(/\r?\n/)
  const year = new Date().getFullYear()
  return blocks
    .map((b) => b.replace(/\s+/g, " ").trim())
    .filter((b) => b && looksLikeBill(b) && findAmount(b))
    .map((b) => ({
      id: newId(source.toLowerCase().replace(/\W+/g, "")),
      title: b.length > 80 ? `${b.slice(0, 80)}…` : b,
      detail,
      source,
      amount: findAmount(b),
      due: findDueDate(b, year),
      link: null,
    }))
}
