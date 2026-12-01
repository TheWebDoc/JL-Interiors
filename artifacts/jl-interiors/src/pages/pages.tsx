import { Link } from "wouter";
import { ArrowRight, Check, Mail, Phone, MapPin, HardHat, Paintbrush } from "lucide-react";
import { InquiryForm } from "@/components/site/inquiry-form";
import { CtaBand, GalleryTile, Lightbox, PageHero, Reveal, useLightbox, useSeo } from "@/components/site/common";
import { EMAIL, PHONE, PHONE_HREF, PROJECT_GALLERY, QUOTE_MAIL, RENO_PROJECTS, RENO_SERVICES, TEAM, img } from "@/lib/site";

export function ProjectsPage() {
  useSeo("Projects | JL Interiors – Durable, High-Quality Construction", "Durable, High-Quality Construction Built to Last. A look at drywall and construction work by JL Interiors across the Okanagan.");
  const lb = useLightbox();
  return (
    <>
      <PageHero eyebrow="Projects" title="Durable, High-Quality Construction Built to Last." image={img("b9040e_e2ef3e947ad5467f98d1a43d85196454~mv2.jpg")} alt="JL Interiors project">
        <div className="mt-8"><Link href="/contact" className="btn-accent">Get a Quote <ArrowRight className="h-4 w-4" aria-hidden /></Link></div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <p className="font-nav text-sm uppercase tracking-[0.18em] text-[#2B5672]">Select any photo to view it larger</p>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {PROJECT_GALLERY.map((p, i) => (
            <Reveal key={p.src} delay={(i % 3) * 80}>
              <GalleryTile image={p} onOpen={() => lb.open(i)} className="w-full aspect-[4/3]" testId={`button-project-${i}`} />
            </Reveal>
          ))}
        </div>
        <Lightbox images={PROJECT_GALLERY} index={lb.index} onClose={lb.close} onIndex={lb.setIndex} />
        <div className="mt-14 flex flex-col md:flex-row md:items-center justify-between gap-6 border-t border-[hsl(var(--border))] pt-10">
          <p className="text-lg text-slate-700 max-w-xl">See more of our renovation work, or ask for a reference package with details on our recent and ongoing projects.</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/renovations" className="btn-ghost text-[#092E4C]">Renovations</Link>
            <Link href="/contact" className="btn-accent">Request Details <ArrowRight className="h-4 w-4" aria-hidden /></Link>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function AboutPage() {
  useSeo("About Us | JL Interiors – We Build for People.", "Founded in 2012, JL Interiors is a privately owned construction company proudly serving the Okanagan region with commercial and residential drywall services.");
  const values = [
    { t: "Relationships", p: ["At JL Interiors, our customers come first. We are committed to understanding and meeting the unique needs of every client, ensuring personalized service and exceptional results on every project."] },
    { t: "Accountability", p: ["At JL Interiors, quality is our top priority. We approach every project with the same care and attention to detail as if it were our own, ensuring exceptional craftsmanship from start to finish.", "Integrity is at the core of everything we do. We honor our commitments, operate responsibly, and communicate with transparency and purpose, building lasting trust with our clients."] },
  ];
  return (
    <>
      <PageHero eyebrow="About Us" title="We Build for People." image={img("c837a6_9f6b4d2b2d664fa7bba5458112875242~mv2.jpg")} alt="Looking at plans" />
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-4">
          <span className="eyebrow">About Us</span>
          <div className="mt-6 font-display text-8xl font-bold text-[#092E4C] leading-none">2012</div>
          <div className="mt-2 font-nav uppercase tracking-[0.18em] text-sm text-[#2B5672]">Year of Establishment</div>
        </Reveal>
        <Reveal className="lg:col-span-8 space-y-5 text-lg leading-relaxed text-slate-700" delay={100}>
          <p className="text-xl md:text-2xl text-[#092E4C] font-normal">Founded in 2012, JL Interiors is a privately owned construction company proudly serving the Okanagan region. Specializing in a wide range of commercial and residential drywall services, we have built a reputation for quality craftsmanship, reliability, and exceptional service.</p>
          <p>With a team of over 100 skilled professionals, we are committed to delivering projects on time and within budget while maintaining the highest standards of safety and customer satisfaction. Our dedicated office staff, including a Project Coordinator, Estimators, and Accounting Assistant, work seamlessly alongside our executive team to ensure smooth operations and top-tier project execution.</p>
          <p>At JL Interiors, we take pride in our local roots, strong team, and unwavering commitment to excellence in every project we undertake.</p>
        </Reveal>
      </section>
      <section className="bg-[#092E4C] text-white blueprint">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 grid md:grid-cols-2 gap-px bg-white/10">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 100} className="bg-[#092E4C] p-8 md:p-12">
              <span className="font-nav text-sm text-[#FD5521]">0{i + 1}</span>
              <h3 className="mt-3 text-3xl font-bold">{v.t}</h3>
              {v.p.map((p) => (<p key={p.slice(0, 16)} className="mt-4 text-white/75 text-lg leading-relaxed">{p}</p>))}
            </Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20">
        <span className="eyebrow">Meet Our Management Team</span>
        <div className="mt-8 grid md:grid-cols-2 gap-6">
          {TEAM.map((t) => (
            <Reveal key={t.name} className="bg-white border border-[hsl(var(--border))] p-8 flex gap-6 items-start">
              <div className="h-20 w-20 shrink-0 grid place-items-center bg-[#2B5672] text-white font-display text-2xl font-bold" aria-hidden>{t.name.split(" ").map((p) => p[0]).join("")}</div>
              <div>
                <h3 className="text-2xl font-bold text-[#092E4C]">{t.name}</h3>
                <div className="font-nav text-xs uppercase tracking-[0.2em] text-[#FD5521]">{t.role}</div>
                <a href={t.tel} className="mt-4 flex items-center gap-2 text-slate-700 hover:text-[#FD5521]"><Phone className="h-4 w-4" aria-hidden />{t.phone}</a>
                <a href={`mailto:${t.email}`} className="mt-1 flex items-center gap-2 text-slate-700 hover:text-[#FD5521]"><Mail className="h-4 w-4" aria-hidden />{t.email}</a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

export function CareersPage() {
  useSeo("Careers | JL Interiors – We Are Hiring Drywallers & Tapers", "We Are Hiring. JL Interiors is hiring Drywallers and Tapers in the Okanagan. Apply by email to simon@jlinteriors.ca.");
  const jobs = [
    { t: "Drywallers", href: "mailto:simon@jlinteriors.ca?subject=Interested%20in%20the%20Drywaller%20Position", Icon: HardHat },
    { t: "Tapers", href: "mailto:simon@jlinteriors.ca?subject=Interested%20in%20the%20Taper%20Position", Icon: Paintbrush },
  ];
  return (
    <>
      <PageHero eyebrow="Careers" title="We Are Hiring." image={img("c837a6_eb05560eb8764160936d511f9cb1af73~mv2.jpg")} alt="Site foremen discussing productivity" />
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-6">
          {jobs.map(({ t, href, Icon }, i) => (
            <Reveal key={t} delay={i * 100} className="group bg-white border border-[hsl(var(--border))] p-8 md:p-10 hover:border-[#FD5521] transition-colors">
              <Icon className="h-10 w-10 text-[#2B5672]" aria-hidden />
              <h2 className="mt-6 text-4xl font-bold text-[#092E4C]">{t}</h2>
              <a href={href} className="btn-accent mt-8" data-testid={`link-apply-${t.toLowerCase()}`}>Apply Now <ArrowRight className="h-4 w-4" aria-hidden /></a>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-slate-600">Applications open your email client addressed to <a href={`mailto:${EMAIL}`} className="text-[#FD5521] underline">{EMAIL}</a>. Questions? Call <a href={PHONE_HREF} className="text-[#FD5521] underline">{PHONE}</a>.</p>
      </section>
    </>
  );
}

export function ContactPage() {
  useSeo("Contact | JL Interiors – Get a Free Drywall Estimate", "Inquiries or Questions. Fill out the contact form now, and we’ll get back to you right away! Call 250-826-4810 or visit #107, 210 Lougheed Rd, Kelowna.");
  return (
    <>
      <section className="bg-[#092E4C] text-white blueprint">
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <span className="eyebrow">Contact</span>
            <h1 className="mt-5 text-4xl md:text-6xl font-bold tracking-tight leading-[1.04]">Inquiries or Questions.</h1>
            <p className="mt-5 text-lg text-white/80">Fill out the contact form now, and we’ll get back to you right away!</p>
            <img src={img("c837a6_d1c2d1c821d7486c9476087d37894788~mv2.jpg")} alt="Safety gear hanging up" fetchPriority="high" className="mt-10 w-full aspect-[4/3] object-cover hidden lg:block" />
          </div>
          <div className="lg:col-span-7 bg-white p-6 md:p-10 border-t-4 border-[#FD5521]">
            <InquiryForm idPrefix="contact" heading="Get a Quote" sub="Required fields are marked with an asterisk." />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 grid md:grid-cols-3 gap-px bg-[hsl(var(--border))] border border-[hsl(var(--border))]">
        <div className="bg-[#F7F7F7] p-8"><MapPin className="h-6 w-6 text-[#FD5521]" aria-hidden /><h2 className="mt-4 text-xl font-bold text-[#092E4C]">Head Office</h2><address className="not-italic mt-2 text-slate-700">#107, 210 Lougheed Rd<br />Kelowna, BC<br />V1V 2M1</address></div>
        <div className="bg-[#F7F7F7] p-8"><Phone className="h-6 w-6 text-[#FD5521]" aria-hidden /><h2 className="mt-4 text-xl font-bold text-[#092E4C]">Inquiries</h2><p className="mt-2 text-slate-700">For any inquiries, questions or comments, please call:</p><a href={PHONE_HREF} className="mt-1 block font-display text-2xl font-bold text-[#092E4C] hover:text-[#FD5521]">{PHONE}</a></div>
        <div className="bg-[#F7F7F7] p-8"><Mail className="h-6 w-6 text-[#FD5521]" aria-hidden /><h2 className="mt-4 text-xl font-bold text-[#092E4C]">Email Us</h2>{TEAM.map((t) => (<a key={t.email} href={`mailto:${t.email}`} className="mt-2 block text-slate-700 hover:text-[#FD5521]">{t.name} – {t.email}</a>))}</div>
      </section>
    </>
  );
}

export function RenovationsPage() {
  useSeo("Renovations | JL Interiors – Our Work", "From smaller renovations to single family houses, large multi-family housing and commercial buildings, JL Interiors has the manpower and experience to complete any renovation project.");
  const all = RENO_PROJECTS.flatMap((p) => p.images);
  const lb = useLightbox();
  let k = 0;
  return (
    <>
      <PageHero eyebrow="Renovations" title="Our Work" image={img("11062b_fc4c3cb445bb49628aedea6fdb24183e~mv2.jpg")} alt="Hardware Tools">
        <div className="mt-8"><a href="#reno-quote" className="btn-accent">Get a Free Estimate <ArrowRight className="h-4 w-4" aria-hidden /></a></div>
      </PageHero>
      <section className="mx-auto max-w-7xl px-5 md:px-8 py-20 grid lg:grid-cols-12 gap-12">
        <Reveal className="lg:col-span-7 space-y-5 text-lg leading-relaxed text-slate-700">
          <p className="text-xl md:text-2xl text-[#092E4C] font-normal">From smaller renovations to single family houses, large multi-family housing and commercial buildings, JL Interiors has the manpower and experience to successfully complete any renovation projects. We have been servicing the Okanagan Valley for over 10 years and have built lasting relationships with individuals, builders and suppliers.</p>
          <p>Our company consists of our Management, Estimation and Service teams, along with nearly one hundred journeymen, drywallers, tapers, framers and more. Each step of your project will be taken care of by hard working professionals and supervised to ensure complete satisfaction with the end product.</p>
        </Reveal>
        <Reveal className="lg:col-span-5 bg-white border border-[hsl(var(--border))] p-8" delay={100}>
          <h2 className="text-xl font-bold text-[#092E4C]">JL Interiors offers the following services (supply and installation):</h2>
          <ul className="mt-5 space-y-3">{RENO_SERVICES.map((s) => (<li key={s} className="flex gap-3 text-slate-800"><Check className="h-5 w-5 text-[#FD5521] shrink-0 mt-0.5" aria-hidden />{s}</li>))}</ul>
          <p className="mt-6 text-slate-700">Please feel free to contact us to get a free estimate.</p>
          <p className="mt-2 text-slate-700">For more details send us an email at <a href={QUOTE_MAIL} className="text-[#FD5521] underline">{EMAIL}</a></p>
          <p className="mt-2 font-normal text-[#2B5672]">We look forward to working with you!</p>
        </Reveal>
      </section>
      <section className="bg-white border-y border-[hsl(var(--border))]">
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-20 space-y-20">
          {RENO_PROJECTS.map((p, i) => (
            <article key={p.title} className="grid lg:grid-cols-12 gap-10 items-center">
              <Reveal className={`lg:col-span-7 grid gap-3 ${p.images.length > 1 ? "grid-cols-2" : ""} ${i % 2 ? "lg:order-2" : ""}`}>
                {p.images.map((im) => { const idx = k++; return (<GalleryTile key={im.src} image={im} onOpen={() => lb.open(idx)} className="w-full aspect-[4/3]" testId={`button-reno-${idx}`} />); })}
              </Reveal>
              <Reveal className="lg:col-span-5" delay={100}>
                <span className="font-nav text-sm text-[#FD5521]">0{i + 1}</span>
                <h2 className="mt-2 text-3xl font-bold text-[#092E4C]">{p.title}</h2>
                <ul className="mt-5 space-y-2.5">{p.items.map((it) => (<li key={it} className="flex gap-3 text-slate-700"><span className="mt-2.5 h-1.5 w-1.5 bg-[#FD5521] shrink-0" aria-hidden />{it}</li>))}</ul>
              </Reveal>
            </article>
          ))}
        </div>
        <Lightbox images={all} index={lb.index} onClose={lb.close} onIndex={lb.setIndex} />
      </section>
      <section id="reno-quote" className="mx-auto max-w-4xl px-5 md:px-8 py-20 scroll-mt-24">
        <span className="eyebrow">Free Estimate</span>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold text-[#092E4C]">Please feel free to contact us to get a free estimate.</h2>
        <div className="mt-8 bg-white p-6 md:p-8 border-t-4 border-[#FD5521]"><InquiryForm idPrefix="reno" defaultService="Renovations" /></div>
      </section>
    </>
  );
}
