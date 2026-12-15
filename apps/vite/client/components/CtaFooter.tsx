import { useState } from "react"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function CtaFooter() {
  const [email, setEmail] = useState("")
  const [joined, setJoined] = useState(false)

  return (
    <footer id="cta" className="mx-auto max-w-7xl px-ds-lg pb-ds-2xl pt-ds-3xl" data-oid="85a08bc25b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="relative overflow-hidden rounded-xl bg-primary p-ds-xl text-primary-foreground shadow-2xl shadow-primary/30 lg:p-ds-3xl" data-oid="a6156f5423">
        <div className="pointer-events-none absolute -right-[120px] -top-[160px] h-[420px] w-[420px] rounded-full bg-ring/50 blur-[90px]" data-oid="aeec45da42" />
        <div className="relative grid items-end gap-ds-2xl lg:grid-cols-12" data-oid="1289784ad7">
          <div className="lg:col-span-7" data-oid="6255673346">
            <h2 className="font-display text-display font-extrabold text-primary-foreground lg:text-[64px]" data-oid="241bac921b">Take care of home, wherever home is.</h2>
            <p className="mt-ds-lg max-w-xl text-[18px] leading-[1.55] text-primary-foreground/80" data-oid="b2a5253766">Join 12,000 families on the waitlist. Early members get their first year of local-currency payments fee-free.</p>
          </div>
          <form
            className="lg:col-span-5"
            onSubmit={(e) => {
              e.preventDefault()
              if (email.includes("@")) setJoined(true)
            }} data-oid="b50a7e5c4e"
          >
            {joined ? (
              <p className="flex items-center gap-ds-sm rounded-full bg-primary-foreground/15 px-ds-lg py-ds-md type-body text-primary-foreground" data-oid="f56208bd44"><CheckCircle2 className="h-5 w-5" data-oid="08f8679cea" />You're on the list — we'll be in touch.</p>
            ) : (
              <div className="flex gap-ds-sm rounded-full bg-primary-foreground/15 p-ds-xs backdrop-blur-xl" data-oid="d71be7e92a">
                <label htmlFor="email" className="sr-only" data-oid="c5ce0a63fa">Email address</label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@family.com" className="min-w-0 flex-1 bg-transparent px-ds-md type-body text-primary-foreground outline-none placeholder:text-primary-foreground/60" data-oid="9e548c1ab7" />
                <button type="submit" className="ds-button min-h-[46px] bg-primary-foreground px-ds-lg text-[15px] text-primary" data-oid="4bcc4832f7">Join waitlist<ArrowRight className="h-4 w-4" data-oid="184b17106a" /></button>
              </div>
            )}
          </form>
        </div>
      </div>
      <div className="mt-ds-xl flex flex-wrap items-center justify-between gap-ds-md" data-oid="03502b6903">
        <p className="type-caption text-muted-foreground" data-oid="67a143deca">© 2026 Kinfold Financial. Payments by licensed partners.</p>
        <ul className="flex gap-ds-lg" data-oid="705bd7512f">
          <li data-oid="77bfa2b524"><a href="#top" className="type-caption text-muted-foreground hover:text-foreground" data-oid="32f0f47314">Privacy</a></li>
          <li data-oid="0871abc4d4"><a href="#top" className="type-caption text-muted-foreground hover:text-foreground" data-oid="5d448b0e78">Security</a></li>
          <li data-oid="6a74f2bb88"><a href="mailto:hello@kinfold.app" className="type-caption text-muted-foreground hover:text-foreground" data-oid="f8614828be">Contact</a></li>
        </ul>
      </div>
    </footer>
  )
}
