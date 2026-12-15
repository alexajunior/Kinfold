import { useSyncExternalStore } from "react"

// Units per 1 USD. Seeded with indicative fallback values, then overwritten by live rates on load.
export const USD_RATES: Record<string, number> = {
  AED: 3.67, AFN: 66, ALL: 83, AMD: 387, ANG: 1.79, AOA: 915, ARS: 1450, AUD: 1.52, AWG: 1.79, AZN: 1.7,
  BAM: 1.67, BBD: 2, BDT: 122, BGN: 1.67, BHD: 0.376, BIF: 2950, BMD: 1, BND: 1.3, BOB: 6.91, BRL: 5.35,
  BSD: 1, BTN: 88.5, BWP: 13.4, BYN: 3.0, BZD: 2.01, CAD: 1.38, CDF: 2250, CHF: 0.8, CLP: 930, CNY: 7.1,
  COP: 3800, CRC: 502, CUP: 24, CVE: 94.5, CZK: 20.8, DJF: 178, DKK: 6.4, DOP: 63, DZD: 130, EGP: 47.5,
  ERN: 15, ETB: 150, EUR: 0.857, FJD: 2.27, FKP: 0.75, GBP: 0.75, GEL: 2.7, GHS: 11, GIP: 0.75, GMD: 72,
  GNF: 8680, GTQ: 7.66, GYD: 209, HKD: 7.78, HNL: 26.3, HTG: 131, HUF: 330, IDR: 16650, ILS: 3.25, INR: 88.5,
  IQD: 1310, IRR: 42100, ISK: 127, JMD: 160, JOD: 0.709, JPY: 155, KES: 129, KGS: 87.4, KHR: 4010, KMF: 421,
  KPW: 900, KRW: 1460, KWD: 0.307, KYD: 0.83, KZT: 510, LAK: 21700, LBP: 89500, LKR: 305, LRD: 180, LSL: 17.2,
  LYD: 5.45, MAD: 9.25, MDL: 17, MGA: 4480, MKD: 52.7, MMK: 2100, MNT: 3580, MOP: 8.01, MRU: 39.9, MUR: 45.8,
  MVR: 15.4, MWK: 1735, MXN: 18.4, MYR: 4.15, MZN: 63.9, NAD: 17.2, NGN: 1450, NIO: 36.8, NOK: 10.1, NPR: 141.6,
  NZD: 1.75, OMR: 0.385, PAB: 1, PEN: 3.38, PGK: 4.25, PHP: 58.9, PKR: 281, PLN: 3.64, PYG: 7050, QAR: 3.64,
  RON: 4.36, RSD: 100.5, RUB: 79, RWF: 1450, SAR: 3.75, SBD: 8.2, SCR: 14.2, SDG: 600, SEK: 9.45, SGD: 1.3,
  SHP: 0.75, SLE: 23.3, SOS: 571, SRD: 38.5, SSP: 4550, STN: 21, SVC: 8.75, SYP: 11000, SZL: 17.2, THB: 32.3,
  TJS: 9.3, TMT: 3.5, TND: 2.95, TOP: 2.4, TRY: 42.4, TTD: 6.78, TWD: 31.2, TZS: 2450, UAH: 41.8, UGX: 3600,
  USD: 1, UYU: 39.8, UZS: 11950, VES: 230, VND: 26300, VUV: 122, WST: 2.8, XAF: 562, XCD: 2.7, XOF: 562,
  XPF: 102, YER: 239, ZAR: 17.2, ZMW: 22.5, ZWG: 26.8,
}

let displayNames: Intl.DisplayNames | null = null
try {
  displayNames = new Intl.DisplayNames(["en"], { type: "currency" })
} catch {
  displayNames = null
}

export type CurrencyInfo = { code: string; name: string; symbol: string }

function symbolFor(code: string) {
  try {
    const parts = new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).formatToParts(0)
    return parts.find((p) => p.type === "currency")?.value ?? code
  } catch {
    return code
  }
}

export const CURRENCIES: CurrencyInfo[] = Object.keys(USD_RATES)
  .map((code) => ({ code, name: displayNames?.of(code) ?? code, symbol: symbolFor(code) }))
  .sort((a, b) => a.name.localeCompare(b.name))

export function convert(amount: number, from: string, to: string) {
  const f = USD_RATES[from] ?? 1
  const t = USD_RATES[to] ?? 1
  return (amount / f) * t
}

export function formatMoney(value: number, code: string) {
  try {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" }).format(value)
  } catch {
    return `${code} ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`
  }
}

// ---- Live rates -------------------------------------------------------------
export type RatesState = { status: "loading" | "live" | "fallback"; updatedAt: Date | null; source: string }

let state: RatesState = { status: "loading", updatedAt: null, source: "" }
const listeners = new Set<() => void>()
let started = false

function setState(next: RatesState) {
  state = next
  listeners.forEach((l) => l())
}

function applyRates(rates: Record<string, unknown>) {
  let count = 0
  for (const [code, value] of Object.entries(rates)) {
    const upper = code.toUpperCase()
    if (upper in USD_RATES && typeof value === "number" && value > 0) {
      USD_RATES[upper] = value
      count++
    }
  }
  return count
}

async function fetchPrimary() {
  const res = await fetch("https://open.er-api.com/v6/latest/USD")
  if (!res.ok) throw new Error("primary failed")
  const data = await res.json()
  if (data.result !== "success" || !data.rates) throw new Error("primary bad payload")
  if (applyRates(data.rates) < 20) throw new Error("primary too few")
  const updatedAt = data.time_last_update_unix ? new Date(data.time_last_update_unix * 1000) : new Date()
  return { updatedAt, source: "ExchangeRate-API" }
}

async function fetchSecondary() {
  const res = await fetch("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json")
  if (!res.ok) throw new Error("secondary failed")
  const data = await res.json()
  if (!data.usd || applyRates(data.usd) < 20) throw new Error("secondary bad payload")
  return { updatedAt: data.date ? new Date(data.date) : new Date(), source: "currency-api" }
}

async function loadRates() {
  try {
    const r = await fetchPrimary()
    setState({ status: "live", ...r })
  } catch {
    try {
      const r = await fetchSecondary()
      setState({ status: "live", ...r })
    } catch {
      if (state.status !== "live") setState({ status: "fallback", updatedAt: null, source: "" })
    }
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  if (!started && typeof window !== "undefined") {
    started = true
    loadRates()
    window.setInterval(loadRates, 30 * 60 * 1000)
  }
  return () => {
    listeners.delete(listener)
  }
}

export function useLiveRates() {
  return useSyncExternalStore(subscribe, () => state, () => state)
}

export function ratesStatusLabel(s: RatesState) {
  if (s.status === "loading") return "Fetching live rates…"
  if (s.status === "fallback") return "Live rates unavailable · showing indicative rates"
  const when = s.updatedAt ? s.updatedAt.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) : "just now"
  return `Live rate · updated ${when}`
}

export function rateLabel(from: string, to: string) {
  const r = convert(1, from, to)
  return `1 ${from} = ${r.toLocaleString("en-US", { maximumSignificantDigits: 5 })} ${to}`
}
