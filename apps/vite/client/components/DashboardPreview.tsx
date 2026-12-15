import { CheckCircle2, CreditCard, GraduationCap, Home, MessageCircle, Mail, Zap, Sparkles } from "lucide-react"

export function DashboardPreview() {
  return (
    <div className="relative" data-oid="dd4025f7e3" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="rounded-xl border border-card bg-card p-ds-lg shadow-2xl shadow-primary/10 backdrop-blur-2xl" data-oid="3f760730e8">
        <div className="flex items-start justify-between" data-oid="3b49b2922d">
          <div data-oid="2471bec7c4">
            <p className="type-caption uppercase text-muted-foreground" data-oid="868a7e2a6d">Due in the next 30 days</p>
            <p className="mt-ds-xs font-display text-[44px] font-extrabold leading-none tracking-[-0.035em] text-foreground" data-oid="fef248e91e">$4,812.40</p>
            <p className="mt-ds-sm type-label text-muted-foreground" data-oid="02a3ecbf70">9 bills · 3 countries · 4 currencies</p>
          </div>
          <span className="flex items-center gap-ds-xs rounded-full bg-accent px-ds-sm py-ds-xs type-caption text-accent-foreground" data-oid="cebe85f11e">
            <Sparkles className="h-3.5 w-3.5" data-oid="0c12c7b06d" />
            CFO summary ready
          </span>
        </div>

        <div className="mt-ds-lg flex h-2 overflow-hidden rounded-full bg-muted" data-oid="1371ad4e56">
          <span className="h-full w-[38%] bg-primary" data-oid="0f4853a82d" />
          <span className="h-full w-[27%] bg-ring" data-oid="697af7e182" />
          <span className="h-full w-[20%] bg-accent-foreground/60" data-oid="7a15cd5b43" />
          <span className="h-full w-[15%] bg-warning" data-oid="0976a9459f" />
        </div>

        <ul className="mt-ds-lg flex flex-col gap-ds-sm" data-oid="4bebfedd44">
          <li className="flex items-center gap-ds-md rounded-lg border border-border bg-secondary p-ds-md" data-oid="f698c58e92">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-destructive/10 text-destructive" data-oid="b9ae9f2edd"><CreditCard className="h-5 w-5" data-oid="1e6cad1175" /></span>
            <div className="min-w-0 flex-1" data-oid="b01726b670">
              <p className="type-label text-foreground" data-oid="2057bfefbd">Amex Platinum · min. payment</p>
              <p className="flex items-center gap-ds-xs type-caption text-muted-foreground" data-oid="7c4d102be9"><Mail className="h-3 w-3" data-oid="61bc4c80e8" />Gmail · due tomorrow</p>
            </div>
            <div className="text-right" data-oid="017b5069bf">
              <p className="type-label text-foreground" data-oid="535ea85fcd">$1,240.00</p>
              <p className="type-caption text-destructive" data-oid="738037ede7">Late fee risk $40</p>
            </div>
          </li>
          <li className="flex items-center gap-ds-md rounded-lg border border-border bg-secondary p-ds-md" data-oid="43c0072737">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary" data-oid="9722bda38d"><GraduationCap className="h-5 w-5" data-oid="abcfbed40f" /></span>
            <div className="min-w-0 flex-1" data-oid="b90ddb3260">
              <p className="type-label text-foreground" data-oid="04230cf69c">Delhi Public School · Term 3</p>
              <p className="flex items-center gap-ds-xs type-caption text-muted-foreground" data-oid="4ec1f0144a"><MessageCircle className="h-3 w-3" data-oid="89ed860c39" />WhatsApp · due Dec 22</p>
            </div>
            <div className="text-right" data-oid="a091ed203e">
              <p className="type-label text-foreground" data-oid="bacec56ddc">₹48,500</p>
              <p className="type-caption text-muted-foreground" data-oid="0b77c26875">≈ $795.40</p>
            </div>
          </li>
          <li className="flex items-center gap-ds-md rounded-lg border border-border bg-secondary p-ds-md" data-oid="986ec3c3d1">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-warning/15 text-warning-foreground" data-oid="bbccc73f9a"><Zap className="h-5 w-5" data-oid="bffd07f981" /></span>
            <div className="min-w-0 flex-1" data-oid="dce2ed08cd">
              <p className="type-label text-foreground" data-oid="a0eb920513">Meralco electricity · Mum's flat</p>
              <p className="flex items-center gap-ds-xs type-caption text-muted-foreground" data-oid="61f0db574b"><MessageCircle className="h-3 w-3" data-oid="ba0fe0ea06" />WhatsApp · due Dec 27</p>
            </div>
            <div className="text-right" data-oid="fe7d7a807d">
              <p className="type-label text-foreground" data-oid="0cc3489212">₱3,240</p>
              <p className="type-caption text-muted-foreground" data-oid="6286484f35">≈ $76.80</p>
            </div>
          </li>
          <li className="flex items-center gap-ds-md rounded-lg border border-border bg-accent/60 p-ds-md" data-oid="aee3f46146">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-accent-foreground" data-oid="67818c90a5"><Home className="h-5 w-5" data-oid="9911b47d13" /></span>
            <div className="min-w-0 flex-1" data-oid="f6910763dc">
              <p className="type-label text-foreground" data-oid="704b189004">Toronto rent · December</p>
              <p className="type-caption text-accent-foreground" data-oid="3b960d0c3f">Paid Dec 1 from RBC chequing</p>
            </div>
            <CheckCircle2 className="h-5 w-5 text-accent-foreground" data-oid="45af36f604" />
          </li>
        </ul>
      </div>

      <div className="absolute -left-ds-3xl top-[38%] hidden w-[280px] rounded-lg border border-card bg-card p-ds-md shadow-xl shadow-foreground/10 backdrop-blur-2xl lg:block" data-oid="43c71e5fac">
        <div className="flex items-center gap-ds-sm" data-oid="9085b7cf3e">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-success-foreground" data-oid="c136f2d6b7"><MessageCircle className="h-3.5 w-3.5" data-oid="47450672fb" /></span>
          <p className="type-label text-foreground" data-oid="6f97764153">Found in “Family · Manila” chat</p>
        </div>
        <p className="mt-ds-sm type-caption text-muted-foreground" data-oid="e99b25cb64">“Anak, Meralco bill came, ₱3,240 by the 27th” — added to Mum's bills.</p>
      </div>

      <div className="absolute -bottom-ds-lg -right-ds-lg hidden items-center gap-ds-sm rounded-full border border-card bg-card py-ds-sm pl-ds-sm pr-ds-md shadow-xl shadow-foreground/10 backdrop-blur-2xl lg:flex" data-oid="f8d81c2077">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground" data-oid="496bebcb63"><CheckCircle2 className="h-4 w-4" data-oid="00cbb88596" /></span>
        <div data-oid="aed93927ec">
          <p className="type-label text-foreground" data-oid="4d496a6eb3">Paid ₹48,500 in rupees</p>
          <p className="type-caption text-muted-foreground" data-oid="382641b86b">From your CAD account · fee $1.20</p>
        </div>
      </div>
    </div>
  )
}
