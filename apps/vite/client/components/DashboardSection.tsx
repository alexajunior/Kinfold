import { useMemo, useState } from "react"
import { AlertTriangle, CalendarClock, CheckCircle2, Mail, MessageCircle, Smartphone, Sparkles } from "lucide-react"
import { CurrencyPicker } from "./CurrencyPicker"
import { convert, formatMoney, ratesStatusLabel, useLiveRates } from "../lib/currencies"

type Household = "all" | "toronto" | "delhi" | "manila"
type Source = "Gmail" | "WhatsApp" | "SMS"

type Bill = {
  id: string
  payee: string
  detail: string
  household: Exclude<Household, "all">
  currency: "CAD" | "INR" | "PHP"
  amount: number
  due: string
  daysLeft: number
  source: Source
  paid?: boolean
}


const BILLS: Bill[] = [
  { id: "amex", payee: "Amex Platinum", detail: "Credit card · minimum $1,240", household: "toronto", currency: "CAD", amount: 1240, due: "Dec 16", daysLeft: 1, source: "Gmail" },
  { id: "dps", payee: "Delhi Public School", detail: "Aarav & Mira · Term 3 fees", household: "delhi", currency: "INR", amount: 48500, due: "Dec 22", daysLeft: 7, source: "WhatsApp" },
  { id: "rogers", payee: "Rogers Ignite", detail: "Home internet", household: "toronto", currency: "CAD", amount: 95, due: "Dec 20", daysLeft: 5, source: "SMS" },
  { id: "meralco", payee: "Meralco", detail: "Mum's electricity · Quezon City", household: "manila", currency: "PHP", amount: 3240, due: "Dec 27", daysLeft: 12, source: "WhatsApp" },
  { id: "td", payee: "TD Visa Infinite", detail: "Credit card · statement balance", household: "toronto", currency: "CAD", amount: 860, due: "Dec 28", daysLeft: 13, source: "Gmail" },
  { id: "caregiver", payee: "Ate Liza", detail: "Mum's caregiver · monthly salary", household: "manila", currency: "PHP", amount: 15000, due: "Dec 30", daysLeft: 15, source: "WhatsApp" },
  { id: "tata", payee: "Tata Power", detail: "Electricity · Dwarka flat", household: "delhi", currency: "INR", amount: 4200, due: "Dec 30", daysLeft: 15, source: "SMS" },
  { id: "pldt", payee: "PLDT Fibr", detail: "Mum's internet", household: "manila", currency: "PHP", amount: 1899, due: "Jan 2", daysLeft: 18, source: "WhatsApp" },
  { id: "star", payee: "Star Health", detail: "Nani's medical insurance", household: "delhi", currency: "INR", amount: 18000, due: "Jan 5", daysLeft: 21, source: "Gmail" },
  { id: "rent", payee: "Toronto rent", detail: "Paid from RBC chequing", household: "toronto", currency: "CAD", amount: 2400, due: "Dec 1", daysLeft: 0, source: "Gmail", paid: true },
]

const sourceIcon = { Gmail: Mail, WhatsApp: MessageCircle, SMS: Smartphone }

function money(value: number, currency: string) {
  return formatMoney(value, currency)
}

export function DashboardSection() {
  const [household, setHousehold] = useState<Household>("all")
  const [inHome, setInHome] = useState(false)
  const [home, setHome] = useState("CAD")
  const rates = useLiveRates()
  const [paid, setPaid] = useState<Set<string>>(() => new Set(BILLS.filter((b) => b.paid).map((b) => b.id)))

  const visible = useMemo(() => BILLS.filter((b) => household === "all" || b.household === household), [household])
  const outstanding = visible.filter((b) => !paid.has(b.id))
  const totalCad = outstanding.reduce((sum, b) => sum + convert(b.amount, b.currency, home), 0)
  const urgent = outstanding.filter((b) => b.daysLeft <= 7)
  const paidCount = visible.filter((b) => paid.has(b.id)).length

  const togglePaid = (id: string) =>
    setPaid((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <section id="dashboard" className="mx-auto max-w-7xl px-ds-lg py-ds-3xl" data-oid="445194c4dc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="857e3ad089">
        <div className="max-w-2xl" data-oid="12e5f82873">
          <p className="type-label text-primary" data-oid="948e8c578d">One dashboard</p>
          <h2 className="mt-ds-sm font-display text-[48px] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground" data-oid="47c1418d9f">Three homes. One list. Nothing forgotten.</h2>
        </div>
        <p className="max-w-md type-body text-muted-foreground" data-oid="05f903c71e">Try it: switch households, flip currencies, and mark bills paid. This is how Kinfold sees your month.</p>
      </div>

      <div className="mt-ds-2xl rounded-xl border border-card bg-card p-ds-lg shadow-2xl shadow-primary/10 backdrop-blur-2xl lg:p-ds-xl" data-oid="546c03d5b5">
        <div className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="7323f73da2">
          <div role="tablist" aria-label="Households" className="flex flex-wrap gap-ds-xs rounded-full bg-muted p-ds-xs" data-oid="9733bac262">
            <button type="button" role="tab" aria-selected={household === "all"} onClick={() => setHousehold("all")} className="rounded-full px-ds-md py-ds-sm type-label text-muted-foreground hover:text-foreground aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-sm" data-oid="13600e2e61">All homes</button>
            <button type="button" role="tab" aria-selected={household === "toronto"} onClick={() => setHousehold("toronto")} className="rounded-full px-ds-md py-ds-sm type-label text-muted-foreground hover:text-foreground aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-sm" data-oid="d2293a6d23">Toronto · You</button>
            <button type="button" role="tab" aria-selected={household === "delhi"} onClick={() => setHousehold("delhi")} className="rounded-full px-ds-md py-ds-sm type-label text-muted-foreground hover:text-foreground aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-sm" data-oid="55949af431">Delhi · Kids & Nani</button>
            <button type="button" role="tab" aria-selected={household === "manila"} onClick={() => setHousehold("manila")} className="rounded-full px-ds-md py-ds-sm type-label text-muted-foreground hover:text-foreground aria-selected:bg-card aria-selected:text-foreground aria-selected:shadow-sm" data-oid="6158927b2d">Manila · Mum</button>
          </div>
          <div className="flex items-center gap-ds-sm" data-oid="0fa00539ab">
          <span className="type-label text-muted-foreground" data-oid="861e041db2">Home currency</span>
          <CurrencyPicker value={home} onChange={setHome} label="Home currency" align="right" />
          <label className="flex cursor-pointer items-center gap-ds-sm type-label text-muted-foreground" data-oid="1fbd67145d">
            <span data-oid="33a63de25c">Convert bills</span>
            <button type="button" role="switch" aria-checked={inHome} onClick={() => setInHome((v) => !v)} className="relative h-7 w-12 rounded-full bg-input transition-colors aria-checked:bg-primary" data-oid="6aa466aebd">
              <span className={`absolute top-1 h-5 w-5 rounded-full bg-primary-foreground shadow transition-all ${inHome ? "left-6" : "left-1"}`} data-oid="0e7fd022b5" data-oid-classname-dynamic="true" />
            </button>
          </label>
          </div>
        </div>

        <div className="mt-ds-xl grid gap-ds-md md:grid-cols-3" data-oid="f18972b8c6">
          <div className="rounded-lg border border-border bg-secondary p-ds-lg" data-oid="76883d66e8">
            <p className="type-caption uppercase text-muted-foreground" data-oid="f670498977">Outstanding</p>
            <p className="mt-ds-sm font-display text-[40px] font-extrabold leading-none tracking-[-0.035em] text-foreground" data-oid="99a6627d7b">{money(totalCad, home)}</p>
            <p className="mt-ds-sm type-caption text-muted-foreground" data-oid="edd9b41303">{`${outstanding.length} bills, converted to ${home} at today's rate`}</p>
            <p className="mt-ds-xs type-caption text-muted-foreground" data-oid="f79d309127">{ratesStatusLabel(rates)}</p>
          </div>
          <div className="rounded-lg border border-border bg-secondary p-ds-lg" data-oid="f6a408c12b">
            <p className="type-caption uppercase text-muted-foreground" data-oid="4f7994db6d">Due within 7 days</p>
            <p className="mt-ds-sm font-display text-[40px] font-extrabold leading-none tracking-[-0.035em] text-destructive" data-oid="e34eab17ef">{urgent.length}</p>
            <p className="mt-ds-sm type-caption text-muted-foreground" data-oid="db2226c5df">{urgent.length ? `Next: ${urgent[0].payee}, ${urgent[0].due}` : "You're clear this week"}</p>
          </div>
          <div className="rounded-lg border border-border bg-accent p-ds-lg" data-oid="a51186e2d2">
            <p className="type-caption uppercase text-accent-foreground" data-oid="41119504a1">Paid this cycle</p>
            <p className="mt-ds-sm font-display text-[40px] font-extrabold leading-none tracking-[-0.035em] text-accent-foreground" data-oid="cb079dbd89">{paidCount}</p>
            <p className="mt-ds-sm type-caption text-accent-foreground" data-oid="b587192d5c">On time, every one</p>
          </div>
        </div>

        <div className="mt-ds-xl grid gap-ds-xl lg:grid-cols-12" data-oid="f5c3ab2689">
          <ul className="flex flex-col gap-ds-sm lg:col-span-8" data-oid="0343f62fb5">
            {visible.map((bill, index) => {
              const Icon = sourceIcon[bill.source]
              const isPaid = paid.has(bill.id)
              const shown = inHome ? money(convert(bill.amount, bill.currency, home), home) : money(bill.amount, bill.currency)
              return (
                <li key={bill.id} data-index={index} data-paid={isPaid} className="group flex items-center gap-ds-md rounded-lg border border-border bg-secondary p-ds-md transition-colors data-[paid=true]:bg-accent/60" data-oid="da621a5946" data-oid-shared="true" data-oid-instance-targetable="true">
                  <span className="flex h-11 w-20 shrink-0 items-center justify-center rounded-md bg-muted type-caption font-medium text-muted-foreground group-data-[paid=true]:bg-accent group-data-[paid=true]:text-accent-foreground" data-oid="88e839b7d5" data-oid-shared="true" data-oid-instance-targetable="true">{bill.currency}</span>
                  <div className="min-w-0 flex-1" data-oid="01d4a7b250" data-oid-shared="true" data-oid-instance-targetable="true">
                    <p className="type-label text-foreground" data-oid="8e919ab8a6" data-oid-shared="true" data-oid-instance-targetable="true">{bill.payee}</p>
                    <p className="truncate type-caption text-muted-foreground" data-oid="b86e783131" data-oid-shared="true" data-oid-instance-targetable="true">{bill.detail}</p>
                  </div>
                  <p className="hidden items-center gap-ds-xs type-caption text-muted-foreground md:flex" data-oid="dfc3071e31" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false"><Icon className="h-3.5 w-3.5" />{bill.source}</p>
                  <p className="hidden w-24 items-center gap-ds-xs type-caption text-muted-foreground sm:flex" data-oid="b4eddc0860" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false"><CalendarClock className="h-3.5 w-3.5" data-oid="b9e7bd9dd8" data-oid-shared="true" data-oid-instance-targetable="true" />{bill.due}</p>
                  <p className="w-28 text-right type-label text-foreground" data-oid="bf43a3ccba" data-oid-shared="true" data-oid-instance-targetable="true">{shown}</p>
                  <button type="button" aria-pressed={isPaid} onClick={() => togglePaid(bill.id)} className="ds-button ds-button-primary w-[92px] aria-pressed:bg-accent aria-pressed:text-accent-foreground" data-oid="d509bbf55a" data-oid-shared="true" data-oid-instance-targetable="true">
                    {isPaid ? "Paid" : "Pay"}
                  </button>
                </li>
              )
            })}
          </ul>

          <aside className="flex flex-col gap-ds-md lg:col-span-4" data-oid="4a23877715">
            <div className="rounded-lg border border-border bg-secondary p-ds-lg" data-oid="a8dd7a8dbf">
              <p className="flex items-center gap-ds-sm type-label text-primary" data-oid="ce987d0c5f"><Sparkles className="h-4 w-4" data-oid="763418ade5" />Your CFO says</p>
              <p className="mt-ds-md type-body text-foreground" data-oid="899f6306ad">Pay Amex today to avoid a $40 late fee. Your TD statement lands after payday — schedule it for Dec 26.</p>
              <p className="mt-ds-md type-body text-muted-foreground" data-oid="ac5e5d961d">INR is 1.8% cheaper than last week. Paying school fees now saves about $14.</p>
            </div>
            <div className="rounded-lg border border-warning/40 bg-warning/10 p-ds-lg" data-oid="f30bb17267">
              <p className="flex items-center gap-ds-sm type-label text-foreground" data-oid="ca9437f14c"><AlertTriangle className="h-4 w-4 text-warning" data-oid="7ec22907c6" />Needs a look</p>
              <p className="mt-ds-sm type-body text-muted-foreground" data-oid="35169096ed">A WhatsApp voice note from Mum mentions “water bill” but no amount. Ask her?</p>
              <button type="button" className="ds-button ds-button-secondary mt-ds-md" data-oid="723dacbf92">Send a quick reply</button>
            </div>
            <p className="flex items-center gap-ds-sm type-caption text-muted-foreground" data-oid="a571f5d043"><CheckCircle2 className="h-4 w-4 text-accent-foreground" data-oid="c22833734b" />Nothing moves without your approval.</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
