import { useState } from "react"
import { ArrowDown, BadgeCheck, Landmark } from "lucide-react"

const RATES = { INR: 60.98, PHP: 42.19, GBP: 0.55 }
const SYMBOLS = { INR: "₹", PHP: "₱", GBP: "£" }
type Cur = keyof typeof RATES

export function PayLocalSection() {
  const [cur, setCur] = useState<Cur>("INR")
  const [cad, setCad] = useState(800)
  const received = Math.round(cad * RATES[cur] * 100) / 100

  return (
    <section id="pay" className="mx-auto max-w-7xl px-ds-lg py-ds-3xl" data-oid="d4dfa80b67" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid items-center gap-ds-3xl rounded-xl border border-card bg-card p-ds-xl shadow-2xl shadow-foreground/5 backdrop-blur-2xl lg:grid-cols-12 lg:p-ds-3xl" data-oid="2a703eb5e9">
        <div className="lg:col-span-6" data-oid="f8a0f35b0c">
          <p className="type-label text-primary" data-oid="97704b092e">Pay like a local</p>
          <h2 className="mt-ds-sm font-display text-[48px] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground" data-oid="a86ea3f75d">Your money, their currency. No wire forms.</h2>
          <p className="mt-ds-lg type-body text-muted-foreground" data-oid="ba3437dfda">Kinfold pays the school, the utility or the caregiver directly in rupees, pesos or pounds — from the account you already have. Real exchange rate, one flat fee, and a receipt in the family chat.</p>
          <ul className="mt-ds-xl flex flex-col gap-ds-md" data-oid="89cd229c3e">
            <li className="flex items-start gap-ds-md" data-oid="e0facc5fca"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" data-oid="86f8fe9853" /><p className="type-body text-foreground" data-oid="6b21784955">Mid-market FX, no hidden 3% markup</p></li>
            <li className="flex items-start gap-ds-md" data-oid="2e9dcd799b"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" data-oid="2daf3136f8" /><p className="type-body text-foreground" data-oid="2a1eba5ed2">Arrives same day via UPI, InstaPay and Faster Payments</p></li>
            <li className="flex items-start gap-ds-md" data-oid="c4f8950d2c"><BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent-foreground" data-oid="ea47cd00b5" /><p className="type-body text-foreground" data-oid="0a08a746d1">Family members can request, you approve with Face ID</p></li>
          </ul>
        </div>

        <div className="lg:col-span-6" data-oid="837b20bae8">
          <div className="mx-auto max-w-md rounded-xl border border-border bg-background/70 p-ds-lg shadow-xl shadow-primary/10 backdrop-blur-xl" data-oid="4150b73a24">
            <p className="type-label text-muted-foreground" data-oid="8fcd71409f">Paying Delhi Public School</p>
            <div className="mt-ds-md ds-field" data-oid="33fecb74c6">
              <label htmlFor="send" className="ds-field-label" data-oid="27a065cf9b">You send (CAD)</label>
              <input id="send" type="number" min={0} value={cad} onChange={(e) => setCad(Number(e.target.value) || 0)} className="ds-input font-display text-[28px] font-extrabold" data-oid="f81d78ee78" />
            </div>
            <div className="my-ds-md flex justify-center" data-oid="07b81df41b">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground" data-oid="15a52da986"><ArrowDown className="h-4 w-4" data-oid="f439f84410" /></span>
            </div>
            <div className="rounded-lg border border-border bg-accent p-ds-md" data-oid="c67a1a6196">
              <p className="type-caption uppercase text-accent-foreground" data-oid="f755dbbca8">They receive</p>
              <output className="mt-ds-xs block font-display text-[34px] font-extrabold tracking-[-0.03em] text-accent-foreground" data-oid="efedc99bbf" data-oid-text-editable="false" data-oid-text-source="expression:d7adc4875fff|expression:8cab434e790c">{SYMBOLS[cur]}{received.toLocaleString("en-US")}</output>
            </div>
            <div className="mt-ds-md flex gap-ds-xs rounded-full bg-muted p-ds-xs" data-oid="1389a84c4c">
              <button type="button" aria-pressed={cur === "INR"} onClick={() => setCur("INR")} className="flex-1 rounded-full py-ds-sm type-label text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm" data-oid="e01c7657fa">INR</button>
              <button type="button" aria-pressed={cur === "PHP"} onClick={() => setCur("PHP")} className="flex-1 rounded-full py-ds-sm type-label text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm" data-oid="b894c88a8c">PHP</button>
              <button type="button" aria-pressed={cur === "GBP"} onClick={() => setCur("GBP")} className="flex-1 rounded-full py-ds-sm type-label text-muted-foreground aria-pressed:bg-card aria-pressed:text-foreground aria-pressed:shadow-sm" data-oid="7aedf7c4ab">GBP</button>
            </div>
            <p className="mt-ds-md flex items-center justify-between type-caption text-muted-foreground" data-oid="b4e045a43c"><span className="flex items-center gap-ds-xs" data-oid="f7b6337d97"><Landmark className="h-3.5 w-3.5" data-oid="122944bad8" />From RBC chequing</span><span data-oid="caf8f0b2b1">Fee $1.20 · arrives today</span></p>
            <button type="button" className="ds-button ds-button-primary mt-ds-lg min-h-[48px] w-full text-[15px]" data-oid="d1e219be0a">Approve payment</button>
          </div>
        </div>
      </div>
    </section>
  )
}
