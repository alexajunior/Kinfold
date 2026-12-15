import { ArrowRight, ShieldCheck } from "lucide-react"
import { DashboardPreview } from "./DashboardPreview"

export function HeroSection() {
  return (
    <section id="top" className="relative mx-auto grid max-w-7xl items-center gap-ds-3xl px-ds-lg pb-ds-3xl pt-[96px] lg:grid-cols-12" data-oid="7ff9250d3b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="lg:col-span-6" data-oid="b999a4c69a">
        <p className="inline-flex items-center gap-ds-sm rounded-full border border-card bg-secondary px-ds-md py-ds-xs type-label text-primary backdrop-blur-xl" data-oid="de202bb9b5">
          <span className="h-2 w-2 rounded-full bg-primary" data-oid="cee6f8ddad" />
          The AI CFO for families living apart
        </p>
        <h1 className="mt-ds-lg font-display text-display font-extrabold text-foreground lg:text-[84px]" data-oid="2ee6c7c3a6">Every bill, every home, one calm view.</h1>
        <p className="mt-ds-lg max-w-xl text-[19px] leading-[1.55] text-muted-foreground" data-oid="78f6e35a8f">Two credit cards in Toronto, school fees in Delhi, Mum's electricity in Manila. Kinfold reads your Gmail and WhatsApp, finds what's due, and lets you pay it in the local currency — before anyone gets a late notice.</p>
        <div className="mt-ds-xl flex flex-wrap items-center gap-ds-md" data-oid="d4d86b40dd">
          <a href="#cta" className="ds-button ds-button-primary min-h-[48px] px-ds-lg text-[15px]" data-oid="f8ba7e80fe">Connect your inbox<ArrowRight className="h-4 w-4" data-oid="e922094d7d" /></a>
          <a href="#dashboard" className="ds-button ds-button-secondary min-h-[48px] px-ds-lg text-[15px]" data-oid="304f334f52">See the dashboard</a>
        </div>
        <p className="mt-ds-lg flex items-center gap-ds-sm type-caption text-muted-foreground" data-oid="34a4e1717a"><ShieldCheck className="h-4 w-4 text-accent-foreground" data-oid="51af2eab21" />Read-only access · bank-grade encryption · you approve every payment</p>
      </div>
      <div className="lg:col-span-6" data-oid="dd78b79614">
        <DashboardPreview />
      </div>
    </section>
  )
}
