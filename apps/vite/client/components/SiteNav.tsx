export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 px-ds-lg pt-ds-md" data-oid="77dddddef0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-card bg-card px-ds-lg py-ds-sm shadow-lg shadow-foreground/5 backdrop-blur-2xl" data-oid="36b8b02730">
        <a href="#top" className="flex items-center gap-ds-sm" data-oid="2e916f5e11">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-[10px] bg-primary" data-oid="3f69312386">
            <span className="absolute left-[7px] h-3.5 w-3.5 rounded-full border-2 border-primary-foreground" data-oid="71a076d95e" />
            <span className="absolute right-[7px] h-3.5 w-3.5 rounded-full border-2 border-primary-foreground/70" data-oid="e3d4ee2006" />
          </span>
          <span className="font-heading text-[19px] font-bold tracking-[-0.02em] text-foreground" data-oid="f6ef15daf6">Kinfold</span>
        </a>
        <ul className="hidden items-center gap-ds-xl md:flex" data-oid="77a43c9dcd">
          <li data-oid="631dbe3207"><a href="#problem" className="type-label text-muted-foreground hover:text-foreground" data-oid="8939d27dfc">Why Kinfold</a></li>
          <li data-oid="a1c12516b8"><a href="#sources" className="type-label text-muted-foreground hover:text-foreground" data-oid="61be876cee">Connections</a></li>
          <li data-oid="2da94293f3"><a href="#dashboard" className="type-label text-muted-foreground hover:text-foreground" data-oid="701dcefc8d">Dashboard</a></li>
          <li data-oid="d7a84f5d2e"><a href="#pay" className="type-label text-muted-foreground hover:text-foreground" data-oid="53e06dacca">Pay locally</a></li>
        </ul>
        <div className="flex items-center gap-ds-sm" data-oid="fdc7452852">
          <a href="#cta" className="ds-button ds-button-secondary hidden sm:inline-flex" data-oid="a59a693e85">Sign in</a>
          <a href="#cta" className="ds-button ds-button-primary" data-oid="8e72965236">Join the waitlist</a>
        </div>
      </nav>
    </header>
  )
}
