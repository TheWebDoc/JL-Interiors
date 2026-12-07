import { Link, useParams } from "wouter";
import { ArrowRight, ArrowUpRight, Check, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CtaBand, PageHero, Reveal, useSeo } from "@/components/site/common";
import { PHONE, PHONE_HREF, SERVICES, img } from "@/lib/site";
import NotFound from "@/pages/not-found";

export function ServicesPage() {
  useSeo(
    "Services | JL Interiors – Commercial, Residential, Pre-Construction & Special Projects",
    "Providing a Full Suite of Services to Fit Your Needs. Drywall, finishing, texture, T-bar ceilings, steel stud framing and insulation across the Okanagan.",
  );
  return (
    <>
      <PageHero eyebrow="Services" title="Providing a Full Suite of Services to Fit Your Needs." sub="Strong Relationships Built on Quality Work & Service." image={img("c837a6_136f489b41d445c38ff79f772d719210~mv2.jpg")} alt="Commercial construction site">
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#services-quote" className="btn-accent">Get a Quote <ArrowRight className="h-4 w-4" aria-hidden /></a>
          <a href={PHONE_HREF} className="btn-ghost text-white"><Phone className="h-4 w-4" aria-hidden />{PHONE}</a>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 space-y-24 md:space-y-32">
        {SERVICES.map((s, i) => (
          <article key={s.slug} className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-start" data-testid={`section-service-${s.slug}`}>
            <Reveal className={`lg:col-span-5 ${i % 2 ? "lg:order-2" : ""}`}>
              <Link href={`/services/${s.slug}`} className="group block relative overflow-hidden" aria-label={`Read more about ${s.title}`}>
                <img src={s.image} alt={s.imageAlt} loading="lazy" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute top-0 left-0 bg-[#092E4C] text-white font-nav text-sm px-4 py-2">0{i + 1}</span>
              </Link>
            </Reveal>
            <Reveal className="lg:col-span-7" delay={100}>
              <span className="eyebrow">Service 0{i + 1}</span>
              <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight text-[#092E4C]">{s.title}</h2>
              {s.lead && <p className="mt-5 text-lg leading-relaxed text-[#092E4C] font-normal">{s.lead}</p>}
              {s.paragraphs.map((p) => (<p key={p.slice(0, 20)} className="mt-5 text-lg leading-relaxed text-slate-700">{p}</p>))}
              {s.list && (
                <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {s.list.map((l) => (<li key={l} className="flex gap-3 text-slate-800"><Check className="h-5 w-5 shrink-0 text-[#FD5521] mt-0.5" aria-hidden />{l}</li>))}
                </ul>
              )}
              {s.closing && <p className="mt-5 text-lg font-normal text-[#2B5672]">{s.closing}</p>}
              <div className="mt-8 flex flex-wrap gap-4 items-center">
                <Link href={`/services/${s.slug}`} className="btn-ghost text-[#092E4C]" data-testid={`link-service-detail-${s.slug}`}>{s.title} <ArrowUpRight className="h-4 w-4" aria-hidden /></Link>
                <Link href={`/services/${s.slug}#enquire`} className="font-display font-bold uppercase tracking-[0.12em] text-sm text-[#FD5521] hover:underline">Enquire about this service</Link>
              </div>
            </Reveal>
          </article>
        ))}
      </section>
      <section id="services-quote" className="bg-[#092E4C] blueprint scroll-mt-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 text-white">
            <span className="eyebrow">Let's Chat!</span>
            <h2 className="mt-4 text-3xl md:text-5xl font-bold tracking-tight">Strong Relationships Built on Quality Work &amp; Service.</h2>
            <p className="mt-5 text-white/75 text-lg">Fill out the contact form now, and we’ll get back to you right away!</p>
          </div>
          <div className="lg:col-span-7"><InquiryForm idPrefix="services" variant="dark" /></div>
        </div>
      </section>
    </>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const s = SERVICES.find((x) => x.slug === slug);
  useSeo(
    s ? `${s.title} | JL Interiors Okanagan Drywall` : "Service not found | JL Interiors",
    s ? `${s.short} JL Interiors – Drywall Done Right. Request a free estimate: 250-826-4810.` : "This page isn’t available.",
    s?.image,
  );
  if (!s) return <NotFound />;
  const others = SERVICES.filter((x) => x.slug !== s.slug);
  return (
    <>
      <PageHero eyebrow="Services" title={s.title} sub="Strong Relationships Built on Quality Work & Service." image={s.image} alt={s.imageAlt}>
        <nav aria-label="Breadcrumb" className="mt-6 font-nav text-sm text-white/60">
          <Link href="/" className="hover:text-white">Home</Link> <span aria-hidden>/</span> <Link href="/services" className="hover:text-white">Services</Link> <span aria-hidden>/</span> <span className="text-white">{s.title}</span>
        </nav>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#enquire" className="btn-accent" data-testid="link-detail-quote">Enquire Now <ArrowRight className="h-4 w-4" aria-hidden /></a>
          <a href={PHONE_HREF} className="btn-ghost text-white"><Phone className="h-4 w-4" aria-hidden />{PHONE}</a>
        </div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-24 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-7">
          {s.lead && <p className="text-xl md:text-2xl leading-relaxed text-[#092E4C] font-normal">{s.lead}</p>}
          {s.list && (
            <ul className="mt-8 border-t border-[hsl(var(--border))]">
              {s.list.map((l, i) => (
                <li key={l} className="flex items-center gap-5 py-4 border-b border-[hsl(var(--border))] text-lg text-[#092E4C]">
                  <span className="font-nav text-sm text-[#FD5521] w-6">0{i + 1}</span><Check className="h-5 w-5 text-[#2B5672]" aria-hidden />{l}
                </li>
              ))}
            </ul>
          )}
          {s.paragraphs.map((p, i) => (<p key={i} className={`mt-6 leading-relaxed text-slate-700 ${i === 0 && !s.lead ? "text-xl md:text-2xl text-[#092E4C] font-normal mt-0" : "text-lg"}`}>{p}</p>))}
          {s.closing && <p className="mt-8 border-l-4 border-[#FD5521] pl-5 text-xl font-normal text-[#2B5672]">{s.closing}</p>}
        </Reveal>
        <Reveal className="lg:col-span-5" delay={120}>
          <img src={s.image} alt={s.imageAlt} loading="lazy" className="w-full aspect-[4/5] object-cover" />
        </Reveal>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="bg-white border-t border-[hsl(var(--border))] py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-3xl">
            <span className="eyebrow">Scope of Work</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[#092E4C]">{s.scopeHeading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-700">{s.scopeIntro}</p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {s.scopeItems.map((item, i) => (
              <div key={item.title} className="bg-[#F7F7F7] border border-[hsl(var(--border))] border-t-2 border-t-[#FD5521] p-6">
                <span className="font-nav text-xs uppercase tracking-[0.2em] text-[#FD5521]">0{i + 1}</span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#092E4C]">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS & PROJECT TYPES */}
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7">
          <span className="eyebrow">How We Work</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[#092E4C]">Our {s.title} Process</h2>
          <ol className="mt-8 border-t border-[hsl(var(--border))]">
            {s.processSteps.map((step, i) => (
              <li key={step.title} className="py-6 border-b border-[hsl(var(--border))] flex gap-5">
                <span className="font-nav text-sm font-medium text-[#FD5521] w-7 shrink-0 pt-1">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#092E4C]">{step.title}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-slate-700">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-5 bg-[#092E4C] text-white blueprint p-7 md:p-9 border-t-4 border-[#FD5521]">
          <span className="eyebrow">Project Types</span>
          <h3 className="mt-4 text-2xl font-bold tracking-tight">Where This Service Fits Best</h3>
          <ul className="mt-6 space-y-3.5">
            {s.projectTypes.map((type) => (
              <li key={type} className="flex gap-3 text-white/85 text-[15px] leading-relaxed">
                <Check className="h-5 w-5 shrink-0 text-[#FD5521] mt-0.5" aria-hidden />
                <span>{type}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-white/15 flex gap-2.5 text-sm text-white/75 leading-relaxed">
            <MapPin className="h-4 w-4 shrink-0 text-[#FD5521] mt-1" aria-hidden />
            <span>{s.serviceAreaNote}</span>
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="bg-white border-t border-[hsl(var(--border))] py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <span className="eyebrow">Common Questions</span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[#092E4C]">{s.title} FAQs</h2>
          <dl className="mt-10 grid md:grid-cols-3 gap-6">
            {s.faqs.map((faq) => (
              <div key={faq.q} className="bg-[#F7F7F7] border border-[hsl(var(--border))] p-6">
                <dt className="font-display text-lg font-bold text-[#092E4C] leading-snug">{faq.q}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-slate-700">{faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="enquire" className="bg-white scroll-mt-24 border-y border-[hsl(var(--border))]">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <span className="eyebrow">Enquire</span>
            <h2 className="mt-4 text-3xl md:text-4xl font-bold tracking-tight text-[#092E4C]">Discuss your {s.title.toLowerCase()} project.</h2>
            <p className="mt-4 text-slate-600">Fill out the contact form now, and we’ll get back to you right away!</p>
            <a href={PHONE_HREF} className="mt-6 inline-flex items-center gap-2 font-display text-2xl font-bold text-[#092E4C] hover:text-[#FD5521]"><Phone className="h-5 w-5 text-[#FD5521]" aria-hidden />{PHONE}</a>
          </div>
          <div className="lg:col-span-8 bg-[#F7F7F7] p-6 md:p-8 border-t-4 border-[#FD5521]">
            <InquiryForm key={s.slug} idPrefix={`svc-${s.slug}`} defaultService={s.key} />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <span className="eyebrow">More Services</span>
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="group bg-white border border-[hsl(var(--border))] hover:border-[#FD5521] transition-colors" data-testid={`link-other-${o.slug}`}>
              <div className="overflow-hidden"><img src={o.image} alt={o.imageAlt} loading="lazy" className="w-full aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <div className="p-5 flex justify-between items-start gap-4">
                <div><div className="font-display text-xl font-bold text-[#092E4C]">{o.title}</div><p className="mt-1 text-sm text-slate-600">{o.short}</p></div>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-[#FD5521] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </div>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
