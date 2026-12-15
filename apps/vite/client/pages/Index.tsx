import { Backdrop } from "../components/Backdrop"
import { SiteNav } from "../components/SiteNav"
import { HeroSection } from "../components/HeroSection"
import { ProblemSection } from "../components/ProblemSection"
import { SourcesSection } from "../components/SourcesSection"
import { DashboardSection } from "../components/DashboardSection"
import { PayLocalSection } from "../components/PayLocalSection"
import { CtaFooter } from "../components/CtaFooter"

export default function Index() {
  return (
    <main className="relative isolate min-h-screen bg-background" data-oid="15ae4ae5b9" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <Backdrop />
      <SiteNav />
      <HeroSection />
      <ProblemSection />
      <SourcesSection />
      <DashboardSection />
      <PayLocalSection />
      <CtaFooter />
    </main>
  )
}
