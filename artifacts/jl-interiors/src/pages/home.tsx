import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CtaBand, GalleryTile, Lightbox, Reveal, useLightbox, useSeo } from "@/components/site/common";
import { HOME_PROJECTS, PARTNERS, PHONE, PHONE_HREF, SERVICES, STATS, img } from "@/lib/site";

function Counter({ to, plain }: { to: number; plain?: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(plain ? to : 0);
  useEffect(() => {
    if (plain) return;
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1400);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, [to, plain]);
  return <span ref={ref}>{n}</span>;
}

const HOME_SERVICE_LABELS = [
  { label: "Commercial Construction", href: "/services/commercial-construction" },
  { label: "Residential Construction", href: "/services/residential-construction" },
  { label: "Pre-Construction", href: "/services/pre-construction" },
  { label: "Restoration & Renovation", href: "/services/special-projects" },
];

export default function Home() {
  useSeo(
    "JL Interiors | Drywall Contractor in Kelowna & the Okanagan",
    "Quality Craftsmanship. Trusted Service. Built to Last. JL Interiors – Drywall Done Right. Commercial and residential drywall and insulation across the Okanagan since 2012.",
  );
  const lb = useLightbox();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#092E4C] text-white">
        <img src={img("c837a6_136f489b41d445c38ff79f772d719210~mv2.jpg")} alt="" aria-hidden fetchPriority="high" loading="eager" className="hero-zoom absolute inset-0 h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#092E4C] via-[#092E4C]/80 to-[#092E4C]/40" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-20 lg:py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="eyebrow animate-in fade-in duration-700">JL Interiors – Drywall Done Right.</span>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="block animate-in fade-in slide-in-from-bottom-4 duration-700">Quality Craftsmanship.</span>
              <span className="block animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">Trusted Service.</span>
              <span className="block text-[#FD5521] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300 fill-mode-both">Built to Last.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/80">From new construction and custom homes to renovations, we handle projects of all sizes.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#hero-quote" className="btn-accent lg:hidden" data-testid="link-hero-quote">Get a Quote <ArrowRight className="h-4 w-4" aria-hidden /></a>
              <Link href="/projects" className="btn-ghost text-white hover:!bg-white hover:!text-[#092E4C] hover:!border-white" data-testid="link-hero-work">Our Work</Link>
              <a href={PHONE_HREF} className="inline-flex items-center gap-2 px-2 py-3 text-white/85 hover:text-white" data-testid="link-hero-phone"><Phone className="h-4 w-4 text-[#FD5521]" aria-hidden />{PHONE}</a>
            </div>
            <dl className="mt-12 hidden md:grid grid-cols-3 max-w-lg border-t border-white/20 pt-6 gap-6">
              <div><dt className="font-nav text-[11px] uppercase tracking-[0.2em] text-white/55">Established</dt><dd className="font-display text-3xl font-bold">2012</dd></div>
              <div><dt className="font-nav text-[11px] uppercase tracking-[0.2em] text-white/55">Projects</dt><dd className="font-display text-3xl font-bold">282</dd></div>
              <div><dt className="font-nav text-[11px] uppercase tracking-[0.2em] text-white/55">Employees</dt><dd className="font-display text-3xl font-bold">150</dd></div>
            </dl>
          </div>
          <div id="hero-quote" className="lg:col-span-5 scroll-mt-28">
            <div className="bg-white p-6 md:p-8 shadow-[0_30px_60px_-25px_rgba(0,0,0,.6)] border-t-4 border-[#FD5521] animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200 fill-mode-both">
              <InquiryForm idPrefix="hero" compact heading="Get a Quote" sub="Tell us about your project, or call our Kelowna office directly." />
            </div>
          </div>
        </div>
      </section>

      {/* COMMERCIAL / RESIDENTIAL */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 relative">
            <img src={img("c837a6_47223d00a4af4c01bde4b5a6b06ea3ad~mv2.jpg")} alt="Framing" loading="lazy" className="w-full aspect-[4/5] object-cover" />
            <img src={img("b9040e_44bb22ac53044155b0c217766979bee7~mv2.jpg")} alt="Commercial Construction" loading="lazy" className="hidden sm:block absolute -bottom-10 -right-6 w-1/2 aspect-[3/2] object-cover border-8 border-[#F7F7F7]" />
          </Reveal>
          <Reveal className="lg:col-span-6" delay={120}>
            <span className="eyebrow">Commercial</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-[#092E4C]">Commercial</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">From small renovations to large multi-family housing and commercial projects, JL Interiors has the expertise and workforce to handle it all. Our process ensures quality at every stage—proper site preparation, skilled boarders and tapers working efficiently, followed by thorough cleanup and quality control. We leave every site clean, organized, and ready for the next phase.</p>
            <Link href="/services/commercial-construction" className="mt-7 inline-flex items-center gap-2 font-display font-bold uppercase tracking-[0.12em] text-sm text-[#2B5672] hover:text-[#FD5521] group" data-testid="link-home-commercial">Commercial Construction <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></Link>
          </Reveal>
        </div>
        <div className="mt-24 md:mt-32 grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <Reveal className="lg:col-span-6 lg:order-2">
            <img src={img("c837a6_a656204e75b84246a3f517833decf462~mv2.jpg")} alt="Residential Construction" loading="lazy" className="w-full aspect-[3/2] object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:order-1" delay={120}>
            <span className="eyebrow">Residential</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-[#092E4C]">Residential</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">At JL Interiors, our team is built for efficiency and quality. With a dedicated management and service team, plus a workforce of approximately 100 skilled drywallers, we operate around the clock to deliver exceptional results. Unlike many competitors, we have a full-time service and cleanup crew, ensuring every project is completed to the highest standards.</p>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">For over a decade, we've proudly served the Okanagan Valley, earning the trust of builders and clients alike. Want to learn more? Contact us today, and we’ll be happy to provide a reference package with details on our recent and ongoing projects.</p>
            <Link href="/contact" className="btn-accent mt-7" data-testid="link-home-reference">Request a Reference Package <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
        </div>
      </section>

      {/* STATS */}
      <section className="relative overflow-hidden bg-[#2B5672] text-white">
        <img src={img("c837a6_eb05560eb8764160936d511f9cb1af73~mv2.jpg")} alt="Site foremen discussing productivity" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity" />
        <div className="relative mx-auto max-w-7xl px-5 md:px-8 py-20">
          <Reveal><span className="eyebrow">About Our Company</span></Reveal>
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/15">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 90} className="bg-[#2B5672]/90 p-6 md:p-8">
                <div className="font-display text-5xl md:text-6xl font-bold tracking-tight" data-testid={`text-stat-${i}`}><Counter to={s.value} plain={s.plain} /></div>
                <div className="mt-2 h-0.5 w-8 bg-[#FD5521]" />
                <div className="mt-3 font-nav text-sm uppercase tracking-[0.16em] text-white/80">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="grid lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Services</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-[#092E4C]">Comprehensive Services Tailored to Your Project Needs.</h2>
            <p className="mt-5 text-lg text-slate-700">From new construction and custom homes to renovations, we handle projects of all sizes.</p>
            <Link href="/services" className="btn-ghost mt-8 text-[#092E4C]" data-testid="link-home-services">Services <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </Reveal>
          <ul className="lg:col-span-7 border-t border-[hsl(var(--border))]">
            {HOME_SERVICE_LABELS.map((s, i) => (
              <Reveal as="li" key={s.label} delay={i * 80}>
                <Link href={s.href} className="group flex items-center justify-between gap-6 py-6 md:py-7 border-b border-[hsl(var(--border))]" data-testid={`link-home-service-${i}`}>
                  <span className="flex items-baseline gap-5">
                    <span className="font-nav text-sm text-[#FD5521]">0{i + 1}</span>
                    <span className="font-display text-2xl md:text-3xl font-bold text-[#092E4C] transition-transform duration-300 group-hover:translate-x-2">{s.label}</span>
                  </span>
                  <span className="h-11 w-11 shrink-0 grid place-items-center border border-[hsl(var(--border))] text-[#092E4C] transition-colors group-hover:bg-[#FD5521] group-hover:border-[#FD5521] group-hover:text-white"><ArrowUpRight className="h-5 w-5" aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal className="grid lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7">
              <span className="eyebrow">Our Projects</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-[#092E4C]">Our Projects</h2>
              <p className="mt-5 text-lg text-slate-700">JL Interiors is a premier Okanagan drywall company, specializing in insulation, boarding, taping, mudding, and texturing. Here are some of our recent and ongoing large-scale projects.</p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link href="/projects" className="btn-ghost text-[#092E4C]" data-testid="link-home-projects">Our Work <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {HOME_PROJECTS.map((p, i) => (
              <Reveal key={p.src} delay={(i % 3) * 80} className={i === 0 || i === 4 ? "row-span-2" : ""}>
                <GalleryTile image={p} onOpen={() => lb.open(i)} className={`w-full ${i === 0 || i === 4 ? "h-full min-h-[320px] md:min-h-[520px]" : "aspect-[4/3]"}`} testId={`button-home-project-${i}`} />
              </Reveal>
            ))}
          </div>
        </div>
        <Lightbox images={HOME_PROJECTS} index={lb.index} onClose={lb.close} onIndex={lb.setIndex} />
      </section>

      {/* PARTNERS */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <Reveal className="text-center">
          <span className="eyebrow">Partners</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[#092E4C]">Our clients are partners for the long run.</h2>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-[hsl(var(--border))] border border-[hsl(var(--border))]">
          {PARTNERS.map((p, i) => (
            <Reveal key={p.src} delay={i * 80} className="bg-[#F7F7F7] h-36 grid place-items-center p-6">
              <img src={p.src} alt={p.alt} loading="lazy" className="max-h-20 max-w-[80%] object-contain grayscale opacity-75 hover:grayscale-0 hover:opacity-100 transition duration-500" />
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand title="Get a Quote" sub="Want to learn more? Contact us today, and we’ll be happy to provide a reference package." />
    </>
  );
}
