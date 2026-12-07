import { useEffect, useRef, useState, useCallback, type ReactNode } from "react";
import { Link } from "wouter";
import { ArrowRight, ChevronLeft, ChevronRight, Phone, X, Mail } from "lucide-react";
import { PHONE, PHONE_HREF, EMAIL, QUOTE_MAIL } from "@/lib/site";

export function useSeo(title: string, description: string, image?: string) {
  useEffect(() => {
    document.title = title;
    const set = (attr: string, key: string, val: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", val);
    };
    const ogImg = new URL(image ?? `${import.meta.env.BASE_URL}images/b9040e_57e441797f324171a9b83977bbd83afd~mv2.png`, window.location.origin).href;
    set("name", "description", description);
    set("property", "og:title", title);
    set("property", "og:description", description);
    set("property", "og:image", ogImg);
    set("property", "og:url", window.location.href);
    set("name", "twitter:title", title);
    set("name", "twitter:description", description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    const base = import.meta.env.BASE_URL.replace(/\/$/, "");
    const rawPath = window.location.pathname.startsWith(base)
      ? window.location.pathname.slice(base.length) || "/"
      : window.location.pathname || "/";
    const cleanPath = rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
    canonical.setAttribute("href", `https://jlinteriors.ca${cleanPath}`);
    window.scrollTo(0, 0);
  }, [title, description, image]);
}

export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" }) {
  const ref = useRef<HTMLElement | null>(null);
  const [inView, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function PageHero({ eyebrow, title, sub, image, alt, children }: { eyebrow: string; title: string; sub?: string; image: string; alt: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-[#092E4C] text-white">
      <img src={image} alt={alt} fetchPriority="high" loading="eager" className="hero-zoom absolute inset-0 h-full w-full object-cover opacity-45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#092E4C] via-[#092E4C]/85 to-[#092E4C]/30" />
      <div className="relative mx-auto max-w-7xl px-5 md:px-8 pt-20 pb-20 md:pt-28 md:pb-24">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl font-bold leading-[1.04] tracking-tight">{title}</h1>
        {sub && <p className="mt-5 max-w-2xl text-lg text-white/80">{sub}</p>}
        {children}
      </div>
      <div className="absolute bottom-0 left-0 h-1.5 w-40 bg-[#FD5521]" />
    </section>
  );
}

export function CtaBand({ title = "Ready to talk about your project?", sub = "Fill out the contact form now, and we’ll get back to you right away!" }: { title?: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden bg-[#FD5521] text-white">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h2>
          <p className="mt-2 text-white/90 text-lg">{sub}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact" className="inline-flex items-center gap-2 bg-[#092E4C] px-6 py-4 font-display font-bold text-[13px] uppercase tracking-[0.12em] hover:bg-[#0c3a60] transition-colors" data-testid="link-cta-quote">
            Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <a href={PHONE_HREF} className="inline-flex items-center gap-2 border-2 border-white px-6 py-[14px] font-display font-bold text-[13px] uppercase tracking-[0.12em] hover:bg-white hover:text-[#FD5521] transition-colors" data-testid="link-cta-phone">
            <Phone className="h-4 w-4" aria-hidden /> {PHONE}
          </a>
          <a href={QUOTE_MAIL} className="inline-flex items-center gap-2 px-3 py-4 font-display font-bold text-[13px] uppercase tracking-[0.12em] underline-offset-4 hover:underline" data-testid="link-cta-email">
            <Mail className="h-4 w-4" aria-hidden /> {EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}

export type GalleryImage = { src: string; alt: string };

export function Lightbox({ images, index, onClose, onIndex }: { images: GalleryImage[]; index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose); onCloseRef.current = onClose;
  const onIndexRef = useRef(onIndex); onIndexRef.current = onIndex;
  const open = index !== null;
  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; prevFocus?.focus(); };
  }, [open]);
  useEffect(() => {
    if (index === null) return;
    const n = images.length;
    const h = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      if (e.key === "ArrowRight") onIndexRef.current((index + 1) % n);
      if (e.key === "ArrowLeft") onIndexRef.current((index - 1 + n) % n);
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [index, images.length]);
  if (index === null) return null;
  const img = images[index];
  const n = images.length;
  return (
    <div role="dialog" aria-modal="true" aria-label="Project photo viewer" className="fixed inset-0 z-[100] bg-[#061f33]/95 flex items-center justify-center p-4 animate-in fade-in duration-200" onClick={onClose} data-testid="lightbox">
      <button ref={closeRef} onClick={onClose} aria-label="Close photo viewer" className="absolute top-4 right-4 h-12 w-12 grid place-items-center text-white hover:bg-white/10" data-testid="button-lightbox-close"><X className="h-6 w-6" /></button>
      {n > 1 && (
        <>
          <button onClick={(e) => { e.stopPropagation(); onIndex((index - 1 + n) % n); }} aria-label="Previous photo" className="absolute left-2 md:left-6 h-12 w-12 grid place-items-center text-white bg-white/10 hover:bg-[#FD5521] transition-colors" data-testid="button-lightbox-prev"><ChevronLeft className="h-6 w-6" /></button>
          <button onClick={(e) => { e.stopPropagation(); onIndex((index + 1) % n); }} aria-label="Next photo" className="absolute right-2 md:right-6 h-12 w-12 grid place-items-center text-white bg-white/10 hover:bg-[#FD5521] transition-colors" data-testid="button-lightbox-next"><ChevronRight className="h-6 w-6" /></button>
        </>
      )}
      <figure className="max-w-6xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <img key={img.src} src={img.src} alt={img.alt} className="max-h-[80dvh] w-auto object-contain animate-in zoom-in-95 fade-in duration-300" />
        <figcaption className="mt-4 font-nav text-xs uppercase tracking-[0.2em] text-white/70">{index + 1} / {n}</figcaption>
      </figure>
    </div>
  );
}

export function useLightbox() {
  const [index, setIndex] = useState<number | null>(null);
  const open = useCallback((i: number) => setIndex(i), []);
  const close = useCallback(() => setIndex(null), []);
  return { index, open, close, setIndex };
}

export function GalleryTile({ image, onOpen, className = "", testId }: { image: GalleryImage; onOpen: () => void; className?: string; testId: string }) {
  return (
    <button type="button" onClick={onOpen} className={`group relative block overflow-hidden bg-[#092E4C] ${className}`} aria-label={`View larger: ${image.alt}`} data-testid={testId}>
      <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-85" />
      <span className="absolute bottom-0 left-0 h-1 w-0 bg-[#FD5521] transition-all duration-500 group-hover:w-full" />
      <span className="absolute top-3 right-3 font-nav text-[10px] uppercase tracking-[0.2em] text-white bg-[#092E4C]/80 px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity">View</span>
    </button>
  );
}
