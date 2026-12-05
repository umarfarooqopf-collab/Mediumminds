import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES, POSTS, formatDate, postHref, postsByDate, type Block } from "../../../data/posts";

// Static export: every article is generated at build time; unknown slugs are 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | MediumMinds Blog`, description: post.excerpt };
}

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return (
        <h2 key={i} className="text-2xl md:text-3xl font-bold mt-12 mb-4">
          {b.text}
        </h2>
      );
    case "ul":
      return (
        <ul key={i} className="my-6 space-y-3">
          {b.items.map((item) => (
            <li key={item} className="flex gap-3">
              <i className="fas fa-check-circle text-primary mt-1.5 text-sm" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={i} className="my-6 space-y-3">
          {b.items.map((item, n) => (
            <li key={item} className="flex gap-3">
              <span className="w-7 h-7 shrink-0 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center justify-center">{n + 1}</span>
              <span className="pt-0.5">{item}</span>
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <aside key={i} className="my-10 rounded-2xl border-l-4 border-primary bg-primary/5 dark:bg-primary/10 p-6 flex gap-4">
          <i className="fas fa-lightbulb text-primary text-xl mt-0.5" aria-hidden="true" />
          <p className="m-0">{b.text}</p>
        </aside>
      );
    default:
      return (
        <p key={i} className="my-5">
          {b.text}
        </p>
      );
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const category = CATEGORIES.find((c) => c.id === post.category)!;
  const more = postsByDate()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  return (
    <>
      {/* Article header */}
      <section className="relative pt-32 pb-16 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 max-w-4xl">
          <nav aria-label="Breadcrumb" className="text-sm text-light-muted dark:text-dark-muted mb-6 flex items-center gap-2">
            <Link href="/blog/" className="hover:text-primary transition-colors">
              Blog
            </Link>
            <i className="fas fa-chevron-right text-[10px]" aria-hidden="true" />
            <Link href={`/blog/#${category.id}`} className="hover:text-primary transition-colors">
              {category.label}
            </Link>
          </nav>
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full mb-5">
            <i className={`fas ${category.icon}`} aria-hidden="true" /> {category.label}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-6">{post.title}</h1>
          <p className="text-lg text-light-muted dark:text-dark-muted mb-6">{post.excerpt}</p>
          <p className="text-sm text-light-muted dark:text-dark-muted flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              <i className="far fa-calendar mr-1.5" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span>
              <i className="far fa-clock mr-1.5" aria-hidden="true" />
              {post.readMinutes} min read
            </span>
            <span>
              <i className="far fa-user mr-1.5" aria-hidden="true" />
              MediumMinds Team
            </span>
          </p>
        </div>
      </section>

      {/* Article body */}
      <article className="py-16">
        <div className="container mx-auto px-6 md:px-12 max-w-3xl text-lg leading-relaxed text-light-text/90 dark:text-dark-text/90">
          {post.body.map(renderBlock)}

          {post.relatedService && (
            <div className="mt-14 rounded-2xl bg-[#0A0A0A] text-white p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-primary font-semibold mb-2">Related service</p>
                <p className="text-xl font-bold">{post.relatedService.title}</p>
              </div>
              <Link
                href={`/services/#${post.relatedService.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold transition-colors shrink-0"
              >
                Learn more <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>
          )}
        </div>
      </article>

      {/* More articles */}
      <section className="py-16 bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex items-end justify-between mb-8 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold">Keep reading</h2>
            <Link href="/blog/" className="text-primary font-semibold hover:underline shrink-0">
              All articles
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {more.map((p) => (
              <Link key={p.slug} href={postHref(p.slug)} className="group rounded-2xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border p-6 hover:border-primary/50 hover:-translate-y-1 transition-all">
                <p className="text-xs font-semibold text-primary mb-3">{CATEGORIES.find((c) => c.id === p.category)?.label}</p>
                <p className="font-bold leading-snug group-hover:text-primary transition-colors">{p.title}</p>
                <p className="text-sm text-light-muted dark:text-dark-muted mt-3">{p.readMinutes} min read</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
