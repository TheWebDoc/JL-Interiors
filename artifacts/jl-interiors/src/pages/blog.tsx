import { Link, useParams } from "wouter";
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, Check, Clock, Phone } from "lucide-react";
import { CtaBand, PageHero, useSeo } from "@/components/site/common";
import { BLOG_POSTS, type BlogBlock } from "@/lib/blog";
import { PHONE, PHONE_HREF, img } from "@/lib/site";
import NotFound from "@/pages/not-found";

export function BlogPage() {
  useSeo(
    "Blog | JL Interiors – Kelowna Drywall & Insulation Insights",
    "Practical guides and industry insights on drywall, insulation, commercial and residential construction in Kelowna and the Okanagan.",
  );

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Drywall & Construction Insights."
        sub="Practical guides for homeowners, builders, and developers across Kelowna and the Okanagan."
        image={img("c837a6_136f489b41d445c38ff79f772d719210~mv2.jpg")}
        alt="JL Interiors commercial and residential construction site in Kelowna"
      />

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-14 md:py-20">
        <div className="space-y-10">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="group grid lg:grid-cols-12 bg-white border border-[hsl(var(--border))] hover:border-[#FD5521] transition-colors overflow-hidden"
              data-testid={`card-blog-${post.slug}`}
            >
                <Link
                  href={`/blog/${post.slug}`}
                  className="lg:col-span-5 block relative overflow-hidden bg-[#092E4C]"
                  aria-label={`Read ${post.title}`}
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    className="h-full w-full min-h-[260px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-0 left-0 bg-[#092E4C] text-white font-nav text-xs uppercase tracking-[0.2em] px-4 py-2">
                    {post.category}
                  </span>
                </Link>

                <div className="lg:col-span-7 p-7 md:p-10 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-nav text-xs uppercase tracking-[0.18em] text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#FD5521]" aria-hidden />
                        <time dateTime={post.dateIso}>{post.date}</time>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#FD5521]" aria-hidden />
                        {post.readTime}
                      </span>
                    </div>

                    <h2 className="mt-4 text-2xl md:text-4xl font-bold tracking-tight text-[#092E4C] leading-[1.12]">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="hover:text-[#FD5521] transition-colors"
                        data-testid={`link-blog-title-${post.slug}`}
                      >
                        {post.title}
                      </Link>
                    </h2>

                    <p className="mt-4 text-lg leading-relaxed text-slate-700">
                      {post.description}
                    </p>
                  </div>

                  <div className="mt-8 pt-6 border-t border-[hsl(var(--border))] flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="btn-accent"
                      data-testid={`link-blog-read-${post.slug}`}
                    >
                      Read Article <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    <Link
                      href="/contact"
                      className="font-display font-bold uppercase tracking-[0.12em] text-sm text-[#092E4C] hover:text-[#FD5521] inline-flex items-center gap-1.5"
                    >
                      Request a Quote <ArrowUpRight className="h-4 w-4" aria-hidden />
                    </Link>
                  </div>
                </div>
              </article>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

function renderBlock(block: BlogBlock, index: number) {
  switch (block.type) {
    case "p":
      return (
        <p
          key={index}
          className={
            index === 0
              ? "text-xl leading-relaxed text-[#092E4C] font-normal"
              : "mt-5 text-[17px] leading-[1.78] text-slate-700"
          }
        >
          {block.text}
        </p>
      );
    case "h2":
      return (
        <h2
          key={index}
          id={block.id}
          className="mt-12 pt-8 border-t border-[hsl(var(--border))] text-2xl md:text-3xl font-bold tracking-tight text-[#092E4C] scroll-mt-28"
        >
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3
          key={index}
          className="mt-8 text-xl md:text-2xl font-bold tracking-tight text-[#2B5672]"
        >
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={index} className="mt-6 space-y-4">
          {block.items.map((item, i) => (
            <li
              key={item.lead ?? `${index}-${i}`}
              className="flex gap-3.5 text-[17px] leading-[1.72] text-slate-700"
            >
              <Check
                className="h-5 w-5 shrink-0 text-[#FD5521] mt-1"
                aria-hidden
              />
              <span>
                {item.lead ? (
                  <>
                    <strong className="font-semibold text-[#092E4C]">{item.lead}</strong>{" "}
                    {item.text}
                  </>
                ) : (
                  item.text
                )}
              </span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={index} className="mt-6 border-t border-[hsl(var(--border))]">
          {block.items.map((item, i) => (
            <li
              key={item.lead}
              className="flex gap-4 py-4 border-b border-[hsl(var(--border))] text-[17px] leading-[1.72] text-slate-700"
            >
              <span className="font-nav text-sm font-medium text-[#FD5521] w-7 shrink-0 pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <strong className="font-semibold text-[#092E4C]">{item.lead}</strong>{" "}
                {item.text}
              </span>
            </li>
          ))}
        </ol>
      );
    case "ctaLink":
      return (
        <p
          key={index}
          className="mt-6 border-l-4 border-[#FD5521] bg-[#F7F7F7] px-5 py-4 text-[17px] leading-relaxed text-[#092E4C]"
        >
          {block.before}
          <a
            href={block.href}
            className="font-semibold text-[#FD5521] underline underline-offset-4 hover:text-[#e2461a]"
          >
            {block.label}
          </a>
          {block.after}
        </p>
      );
  }
}

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  useSeo(
    post ? `${post.title} | JL Interiors` : "Article not found | JL Interiors",
    post ? post.description : "This article isn’t available.",
    post?.image,
  );

  if (!post) return <NotFound />;

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);
  const headings = post.blocks.filter(
    (b): b is Extract<BlogBlock, { type: "h2" }> => b.type === "h2",
  );

  return (
    <>
      <PageHero
        eyebrow={post.category}
        title={post.title}
        image={post.image}
        alt={post.imageAlt}
      >
        <nav aria-label="Breadcrumb" className="mt-6 font-nav text-sm text-white/60">
          <Link href="/" className="hover:text-white">
            Home
          </Link>{" "}
          <span aria-hidden>/</span>{" "}
          <Link href="/blog" className="hover:text-white">
            Blog
          </Link>{" "}
          <span aria-hidden>/</span>{" "}
          <span className="text-white">{post.title}</span>
        </nav>

        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 font-nav text-xs uppercase tracking-[0.18em] text-white/75">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 text-[#FD5521]" aria-hidden />
            <time dateTime={post.dateIso}>{post.date}</time>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#FD5521]" aria-hidden />
            {post.readTime}
          </span>
          <span>Kelowna, BC</span>
        </div>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 md:px-8 py-16 md:py-24 grid lg:grid-cols-12 gap-12 items-start">
        <article className="lg:col-span-8 bg-white border border-[hsl(var(--border))] p-7 sm:p-10 md:p-12">
          {post.blocks.map((block, index) => renderBlock(block, index))}

          <div className="mt-12 pt-8 border-t border-[hsl(var(--border))] flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-display font-bold text-sm uppercase tracking-[0.12em] text-[#092E4C] hover:text-[#FD5521] transition-colors"
              data-testid="link-back-to-blog"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> Back to Blog
            </Link>
            <Link href="/contact" className="btn-accent" data-testid="link-post-quote">
              Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </article>

        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          <div className="bg-white border border-[hsl(var(--border))] p-6">
            <span className="eyebrow">In This Guide</span>
            <nav aria-label="Article sections" className="mt-4">
              <ul className="space-y-2.5 text-[15px]">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className="text-slate-700 hover:text-[#FD5521] transition-colors leading-snug block"
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="bg-[#092E4C] text-white blueprint p-7 border-t-4 border-[#FD5521]">
            <span className="eyebrow">Kelowna &amp; Okanagan</span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight">
              Need a drywall or insulation quote?
            </h2>
            <p className="mt-3 text-white/75 text-[15px] leading-relaxed">
              Serving residential, commercial, and multi-family projects across the Okanagan since 2012.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link href="/contact" className="btn-accent justify-center">
                Get a Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href={PHONE_HREF}
                className="btn-ghost justify-center text-white"
              >
                <Phone className="h-4 w-4" aria-hidden /> {PHONE}
              </a>
            </div>
          </div>
        </aside>
      </section>

      {otherPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 md:px-8 pb-20">
          <span className="eyebrow">More from the Blog</span>
          <div className="mt-8 grid md:grid-cols-2 gap-6">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="group bg-white border border-[hsl(var(--border))] hover:border-[#FD5521] transition-colors flex flex-col"
                data-testid={`link-other-blog-${other.slug}`}
              >
                <div className="overflow-hidden relative bg-[#092E4C]">
                  <img
                    src={other.image}
                    alt={other.imageAlt}
                    loading="lazy"
                    className="w-full aspect-[16/9] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-0 left-0 bg-[#092E4C] text-white font-nav text-xs uppercase tracking-[0.2em] px-3 py-1.5">
                    {other.category}
                  </span>
                </div>
                <div className="p-6 flex justify-between items-start gap-4 flex-1">
                  <div>
                    <div className="font-display text-xl font-bold text-[#092E4C] group-hover:text-[#FD5521] transition-colors">
                      {other.title}
                    </div>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                      {other.description}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#FD5521] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 mt-1"
                    aria-hidden
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
