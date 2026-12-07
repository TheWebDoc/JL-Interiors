import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, Mail, MapPin, ArrowRight, ChevronDown } from "lucide-react";
import { LOGO, NAV, PHONE, PHONE_HREF, TEAM, SERVICES, EMAIL } from "@/lib/site";

function Header() {
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, [loc]);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 12);
    h();
    window.addEventListener("scroll", h, { passive: true });
    return () => window.removeEventListener("scroll", h);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);
  const active = (href: string) => (href === "/" ? loc === "/" : loc.startsWith(href) || (href === "/renovations" && loc === "/s-projects-side-by-side"));

  return (
    <>
      <div className="hidden md:block bg-[#092E4C] text-white/80 text-[13px]">
        <div className="mx-auto max-w-7xl px-8 h-9 flex items-center justify-between">
          <span className="font-nav tracking-wide">Okanagan drywall &amp; insulation since 2012 · #107, 210 Lougheed Rd, Kelowna, BC</span>
          <div className="flex items-center gap-6">
            <a href={PHONE_HREF} className="inline-flex items-center gap-1.5 hover:text-white" data-testid="link-topbar-phone"><Phone className="h-3.5 w-3.5" aria-hidden />{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="inline-flex items-center gap-1.5 hover:text-white" data-testid="link-topbar-email"><Mail className="h-3.5 w-3.5" aria-hidden />{EMAIL}</a>
          </div>
        </div>
      </div>
      <header className={`sticky top-0 z-50 bg-white transition-shadow ${scrolled ? "shadow-[0_6px_24px_-12px_rgba(9,46,76,.35)]" : ""}`}>
        <div className="mx-auto max-w-7xl px-5 md:px-8 h-[76px] flex items-center justify-between gap-6">
          <Link href="/" className="shrink-0" aria-label="JL Interiors home" data-testid="link-logo">
            <img src={LOGO} alt="JL Interiors Drywall & Insulation Logo" className="h-14 w-auto" width={159} height={91} />
          </Link>
          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {NAV.map((n) =>
              n.href === "/services" ? (
                <div key={n.href} className="relative group" data-testid="nav-services-dropdown">
                  <Link
                    href={n.href}
                    className={`relative px-3 py-2 font-nav text-[15px] tracking-wide transition-colors inline-flex items-center gap-1 ${active(n.href) ? "text-[#FD5521]" : "text-[#092E4C] hover:text-[#2B5672]"}`}
                    aria-current={active(n.href) ? "page" : undefined}
                    data-testid="link-nav-services"
                  >
                    {n.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180 group-focus-within:rotate-180" aria-hidden />
                    <span className={`absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[#FD5521] origin-left transition-transform duration-300 ${active(n.href) ? "scale-x-100" : "scale-x-0"}`} />
                  </Link>
                  <div className="invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-3 z-50 w-72">
                    <div className="bg-white border border-[hsl(var(--border))] border-t-2 border-t-[#FD5521] shadow-[0_18px_40px_-16px_rgba(9,46,76,0.35)] py-2">
                      {SERVICES.map((s) => {
                        const subHref = `/services/${s.slug}`;
                        const subActive = loc === subHref;
                        return (
                          <Link
                            key={s.slug}
                            href={subHref}
                            className={`block px-5 py-3 transition-colors border-b border-[hsl(var(--border))]/60 last:border-b-0 ${subActive ? "bg-[#F7F7F7] text-[#FD5521]" : "text-[#092E4C] hover:bg-[#F7F7F7] hover:text-[#FD5521]"}`}
                            data-testid={`link-nav-service-${s.slug}`}
                          >
                            <div className="font-display text-[14px] font-bold tracking-tight">{s.title}</div>
                            <div className="mt-0.5 text-xs text-slate-500 line-clamp-1">{s.short}</div>
                          </Link>
                        );
                      })}
                      <Link
                        href="/services"
                        className="flex items-center justify-between px-5 py-2.5 bg-[#092E4C] text-white font-nav text-xs uppercase tracking-[0.16em] hover:bg-[#0c3a60] transition-colors mt-1"
                        data-testid="link-nav-services-all"
                      >
                        View All Services <ArrowRight className="h-3.5 w-3.5 text-[#FD5521]" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={n.href} href={n.href} className={`relative px-3 py-2 font-nav text-[15px] tracking-wide transition-colors ${active(n.href) ? "text-[#FD5521]" : "text-[#092E4C] hover:text-[#2B5672]"}`} aria-current={active(n.href) ? "page" : undefined} data-testid={`link-nav-${n.label.toLowerCase().replace(/\s/g, "-")}`}>
                  {n.label}
                  <span className={`absolute left-3 right-3 -bottom-0.5 h-[2px] bg-[#FD5521] origin-left transition-transform duration-300 ${active(n.href) ? "scale-x-100" : "scale-x-0"}`} />
                </Link>
              ),
            )}
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-accent hidden sm:inline-flex !py-3 !px-5" data-testid="link-header-quote">Get a Quote</Link>
            <button className="lg:hidden h-11 w-11 grid place-items-center text-[#092E4C] border border-[hsl(var(--border))]" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} data-testid="button-mobile-menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div id="mobile-nav" className="lg:hidden fixed inset-x-0 top-[76px] bottom-0 bg-white overflow-y-auto animate-in fade-in slide-in-from-top-2 duration-200">
            <nav aria-label="Mobile" className="px-5 py-4 flex flex-col">
              {NAV.map((n) =>
                n.href === "/services" ? (
                  <div key={n.href} className="border-b border-[hsl(var(--border))]">
                    <div className="flex items-center justify-between">
                      <Link href={n.href} className={`py-4 flex-1 text-2xl font-display font-bold ${active(n.href) ? "text-[#FD5521]" : "text-[#092E4C]"}`} data-testid="link-mobile-services">
                        {n.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-expanded={mobileServicesOpen}
                        aria-label="Toggle service pages"
                        className="h-11 w-11 grid place-items-center text-[#092E4C]"
                        data-testid="button-mobile-services-toggle"
                      >
                        <ChevronDown className={`h-5 w-5 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180 text-[#FD5521]" : "opacity-60"}`} aria-hidden />
                      </button>
                    </div>
                    {mobileServicesOpen && (
                      <div className="pb-4 pl-4 flex flex-col gap-1 border-l-2 border-[#FD5521] ml-1 mb-2">
                        {SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            href={`/services/${s.slug}`}
                            className={`py-2 font-nav text-base flex items-center justify-between ${loc === `/services/${s.slug}` ? "text-[#FD5521] font-medium" : "text-slate-700 hover:text-[#092E4C]"}`}
                            data-testid={`link-mobile-service-${s.slug}`}
                          >
                            {s.title}
                            <ArrowRight className="h-4 w-4 opacity-40" aria-hidden />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link key={n.href} href={n.href} className={`py-4 border-b border-[hsl(var(--border))] text-2xl font-display font-bold flex justify-between items-center ${active(n.href) ? "text-[#FD5521]" : "text-[#092E4C]"}`} data-testid={`link-mobile-${n.label.toLowerCase().replace(/\s/g, "-")}`}>
                    {n.label} <ArrowRight className="h-5 w-5 opacity-40" aria-hidden />
                  </Link>
                ),
              )}
              <Link href="/contact" className="btn-accent justify-center mt-6">Get a Quote</Link>
              <a href={PHONE_HREF} className="btn-ghost justify-center mt-3 text-[#092E4C]"><Phone className="h-4 w-4" aria-hidden /> Call {PHONE}</a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

function Footer() {
  return (
    <footer className="bg-[#092E4C] text-white blueprint">
      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-8">
        <div className="mb-12">
          <span className="eyebrow">Meet Our Management Team</span>
          <div className="mt-6 grid sm:grid-cols-2 gap-px bg-white/10">
            {TEAM.map((t) => (
              <div key={t.name} className="bg-[#092E4C] p-6 md:p-8 flex items-start gap-5" data-testid={`card-team-${t.name.split(" ")[0].toLowerCase()}`}>
                <div className="h-14 w-14 shrink-0 grid place-items-center bg-[#2B5672] font-display font-bold text-lg" aria-hidden>{t.name.split(" ").map((p) => p[0]).join("")}</div>
                <div>
                  <div className="font-display text-xl font-bold">{t.name}</div>
                  <div className="font-nav text-xs uppercase tracking-[0.2em] text-[#FD5521] mt-0.5">{t.role}</div>
                  <div className="mt-3 flex flex-col gap-1 text-white/75 text-[15px]">
                    <a href={t.tel} className="hover:text-white inline-flex items-center gap-2"><Phone className="h-3.5 w-3.5" aria-hidden />{t.phone}</a>
                    <a href={`mailto:${t.email}`} className="hover:text-white inline-flex items-center gap-2"><Mail className="h-3.5 w-3.5" aria-hidden />{t.email}</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-10 md:grid-cols-12 border-t border-white/10 pt-12">
          <div className="md:col-span-4">
            <div className="inline-block bg-white p-3"><img src={LOGO} alt="JL Interiors Drywall & Insulation Logo" className="h-14 w-auto" loading="lazy" /></div>
            <p className="mt-5 text-white/70 max-w-xs">JL Interiors – Drywall Done Right.</p>
          </div>
          <div className="md:col-span-3">
            <h3 className="font-nav text-xs uppercase tracking-[0.2em] text-white/50">Head Office</h3>
            <address className="not-italic mt-3 text-white/85 leading-relaxed flex gap-2"><MapPin className="h-4 w-4 mt-1 shrink-0 text-[#FD5521]" aria-hidden /><span>#107, 210 Lougheed Rd<br />Kelowna, BC<br />V1V 2M1</span></address>
            <a href={PHONE_HREF} className="mt-2 inline-flex items-center gap-2 hover:text-[#FD5521]"><Phone className="h-4 w-4 text-[#FD5521]" aria-hidden />{PHONE}</a>
          </div>
          <div className="md:col-span-2">
            <h3 className="font-nav text-xs uppercase tracking-[0.2em] text-white/50">Services</h3>
            <ul className="mt-3 space-y-2 text-white/80">
              {SERVICES.map((s) => (<li key={s.slug}><Link href={`/services/${s.slug}`} className="hover:text-white">{s.title}</Link></li>))}
              <li><Link href="/renovations" className="hover:text-white">Renovations</Link></li>
            </ul>
          </div>
          <div className="md:col-span-3">
            <h3 className="font-nav text-xs uppercase tracking-[0.2em] text-white/50">Inquiries</h3>
            <p className="mt-3 text-white/80">For any inquiries, questions or comments, please call:</p>
            <a href={PHONE_HREF} className="mt-2 block font-display text-2xl font-bold hover:text-[#FD5521]" data-testid="link-footer-phone">{PHONE}</a>
            <a href={`mailto:${EMAIL}`} className="mt-3 inline-flex items-center gap-2 text-[#FD5521] font-display font-bold uppercase tracking-[0.12em] text-sm hover:underline" data-testid="link-footer-email"><Mail className="h-4 w-4" aria-hidden />Email Us</a>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-3 text-sm text-white/50">
          <span>© 2025 JL Interiors</span>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2">
            {NAV.slice(1).map((n) => (<Link key={n.href} href={n.href} className="hover:text-white">{n.label}</Link>))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

function MobileCallBar() {
  return (
    <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 shadow-[0_-8px_24px_-12px_rgba(9,46,76,.5)]">
      <a href={PHONE_HREF} className="flex items-center justify-center gap-2 bg-[#092E4C] text-white py-3.5 font-display font-bold text-sm uppercase tracking-wider" data-testid="link-mobilebar-call"><Phone className="h-4 w-4" aria-hidden />Call</a>
      <Link href="/contact" className="flex items-center justify-center gap-2 bg-[#FD5521] text-white py-3.5 font-display font-bold text-sm uppercase tracking-wider" data-testid="link-mobilebar-quote">Get a Quote</Link>
    </div>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#F7F7F7] pb-[52px] sm:pb-0">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] bg-[#FD5521] text-white px-4 py-2">Skip to Main Content</a>
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <MobileCallBar />
    </div>
  );
}
