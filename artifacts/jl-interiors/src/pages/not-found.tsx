import { Link } from "wouter";
import { useSeo } from "@/components/site/common";
import { PHONE, PHONE_HREF } from "@/lib/site";

export default function NotFound() {
  useSeo("404 | JL Interiors", "This page isn’t available.");
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center">
      <span className="eyebrow">Error: Page Not Found</span>
      <h1 className="mt-4 font-display text-8xl font-bold text-[#092E4C]">404</h1>
      <p className="mt-4 text-lg text-slate-600">This page isn’t available.</p>
      <div className="mt-8 flex justify-center flex-wrap gap-3">
        <Link href="/" className="btn-accent">Go to Homepage</Link>
        <a href={PHONE_HREF} className="btn-ghost text-[#092E4C]">Call {PHONE}</a>
      </div>
    </section>
  );
}
