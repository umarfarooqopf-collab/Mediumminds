import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIES, formatDate, postHref, postsByDate } from "../../data/posts";

export const metadata: Metadata = {
  title: "Blog | MediumMinds",
  description: "Practical articles from MediumMinds on AI and automation, web and software, and building a career in tech.",
};

export default function BlogPage() {
  const posts = postsByDate();
  const [featured] = posts;
  const featuredCat = CATEGORIES.find((c) => c.id === featured.category)!;

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            The MediumMinds <span className="text-primary">Blog</span>
          </h1>
          <p className="text-lg text-light-muted dark:text-dark-muted max-w-3xl mx-auto">
            Practical guides on AI and automation, building and protecting software, and growing a career in tech.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {CATEGORIES.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-full border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg hover:border-primary hover:text-primary transition-colors"
              >
                <i className={`fas ${c.icon} text-primary text-xs`} aria-hidden="true" /> {c.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="pt-16">
        <div className="container mx-auto px-6 md:px-12">
          <Link
            href={postHref(featured.slug)}
            className="group relative block overflow-hidden rounded-3xl bg-[#0A0A0A] text-white p-8 md:p-12 hover:shadow-[0_20px_40px_rgba(255,94,44,0.2)] transition-shadow"
          >
            <span className="pointer-events-none absolute -right-24 -top-24 w-80 h-80 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
            <div className="relative max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                Latest article · {featuredCat.label}
              </p>
              <h2 className="text-2xl md:text-4xl font-bold leading-tight group-hover:text-primary transition-colors">{featured.title}</h2>
              <p className="mt-4 text-white/70 text-lg">{featured.excerpt}</p>
              <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/60">
                <span>
                  {formatDate(featured.date)} · {featured.readMinutes} min read
                </span>
                <span className="inline-flex items-center gap-2 font-semibold text-white">
                  Read article <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                </span>
              </p>
            </div>
          </Link>
        </div>
      </section>

      {/* By category */}
      <section className="py-16">
        <div className="container mx-auto px-6 md:px-12 space-y-16">
          {CATEGORIES.map((c) => {
            const list = posts.filter((p) => p.category === c.id);
            if (!list.length) return null;
            return (
              <div key={c.id} id={c.id} className="scroll-mt-28">
                <div className="flex items-center gap-4 mb-8">
                  <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <i className={`fas ${c.icon}`} aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">{c.label}</h2>
                    <p className="text-light-muted dark:text-dark-muted text-sm">{c.blurb}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {list.map((p) => (
                    <Link
                      key={p.slug}
                      href={postHref(p.slug)}
                      className="group flex flex-col rounded-2xl border border-light-border dark:border-dark-border bg-light-card dark:bg-dark-card p-7 hover:border-primary/50 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(255,94,44,0.1)] transition-all"
                    >
                      <h3 className="text-xl font-bold leading-snug group-hover:text-primary transition-colors">{p.title}</h3>
                      <p className="mt-3 text-light-muted dark:text-dark-muted leading-relaxed flex-1">{p.excerpt}</p>
                      <p className="mt-6 text-sm text-light-muted dark:text-dark-muted flex items-center justify-between">
                        <span>
                          {formatDate(p.date)} · {p.readMinutes} min read
                        </span>
                        <span className="text-primary font-semibold inline-flex items-center gap-1.5">
                          Read <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
                        </span>
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
