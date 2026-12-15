import { BellOff, CreditCard, Globe2, Layers } from "lucide-react"

export function ProblemSection() {
  return (
    <section id="problem" className="mx-auto max-w-7xl px-ds-lg py-ds-3xl" data-oid="42b79393c1" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid gap-ds-2xl lg:grid-cols-12" data-oid="5de96a816f">
        <div className="lg:col-span-5 lg:sticky lg:top-[120px] lg:self-start" data-oid="ad8701e69b">
          <p className="type-label text-primary" data-oid="04bf969b2a">The problem</p>
          <h2 className="mt-ds-sm font-display text-[48px] font-extrabold leading-[1.05] tracking-[-0.035em] text-foreground" data-oid="6df2224ca0">More than two cards? Ever missed a payment?</h2>
          <p className="mt-ds-lg type-body text-muted-foreground" data-oid="931af7b5b6">When your family lives across borders, your bills do too. They arrive by email, by WhatsApp voice note, by a photo of a paper slip — in rupees, pesos, pounds and dollars. No single app sees all of it. So you keep it in your head, and sometimes your head forgets.</p>
        </div>

        <div className="grid gap-ds-md sm:grid-cols-2 lg:col-span-7" data-oid="cffe28ddcf">
          <div className="rounded-xl border border-card bg-card p-ds-xl shadow-xl shadow-foreground/5 backdrop-blur-2xl sm:col-span-2" data-oid="1bbc8a97e4">
            <div className="flex flex-wrap items-end justify-between gap-ds-lg" data-oid="543c564504">
              <div data-oid="116ca80cef">
                <p className="font-display text-[96px] font-extrabold leading-none tracking-[-0.04em] text-primary" data-oid="ec074c42b0">$1,490</p>
                <p className="mt-ds-sm type-label text-muted-foreground" data-oid="2111925e8e">Average late fees and FX markups a cross-border family pays each year*</p>
              </div>
              <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-primary/10 text-primary" data-oid="edcc6cadbb"><BellOff className="h-7 w-7" data-oid="53da458a75" /></span>
            </div>
          </div>

          <div className="rounded-xl border border-card bg-card p-ds-lg shadow-xl shadow-foreground/5 backdrop-blur-2xl" data-oid="c31c1a7f4d">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-destructive/10 text-destructive" data-oid="a978009ca1"><CreditCard className="h-5 w-5" data-oid="79d99745e3" /></span>
            <h3 className="mt-ds-lg type-heading text-foreground" data-oid="2f78676bd0">Cards with different cycles</h3>
            <p className="mt-ds-sm type-body text-muted-foreground" data-oid="44f9bf70a8">Statement on the 3rd, due on the 28th, another due on the 15th. One slip costs interest and your credit score.</p>
          </div>

          <div className="rounded-xl border border-card bg-card p-ds-lg shadow-xl shadow-foreground/5 backdrop-blur-2xl sm:translate-y-ds-2xl" data-oid="c9b1809996">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-warning/15 text-warning-foreground" data-oid="bb21c57936"><Globe2 className="h-5 w-5" data-oid="2c22690dd0" /></span>
            <h3 className="mt-ds-lg type-heading text-foreground" data-oid="2b7219bc19">Bills in other countries</h3>
            <p className="mt-ds-sm type-body text-muted-foreground" data-oid="23edcb0abf">Your parents' utilities, a sibling's tuition, a mortgage back home — each with its own portal and currency.</p>
          </div>

          <div className="rounded-xl border border-card bg-card p-ds-lg shadow-xl shadow-foreground/5 backdrop-blur-2xl" data-oid="6830eefbd8">
            <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent text-accent-foreground" data-oid="dca31ffc8a"><Layers className="h-5 w-5" data-oid="ce82439bac" /></span>
            <h3 className="mt-ds-lg type-heading text-foreground" data-oid="a62d2a3912">Reminders scattered everywhere</h3>
            <p className="mt-ds-sm type-body text-muted-foreground" data-oid="e271d3612c">A forwarded email, a chat message from Dad, a school circular. Nothing adds up to one list.</p>
          </div>
        </div>
      </div>
      <p className="mt-ds-3xl type-caption text-muted-foreground" data-oid="ce5e4eaf45">*Illustrative estimate for households paying bills in 3+ currencies.</p>
    </section>
  )
}
