"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORIES, formatDate, postHref, postsByDate } from "../data/posts";
import { useDropdown } from "./useDropdown";

const ordered = postsByDate();
const featured = ordered[0];

/** Desktop "Blog" nav item: featured latest article on the left, posts by category on the right. */
export function BlogMegaMenu() {
  const { open, setOpen, rootRef, show, hide } = useDropdown();
  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className="static" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        className={`nav-link inline-flex items-center gap-1 ${open ? "text-primary" : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="blog-mega-menu"
        onClick={() => setOpen((o) => !o)}
      >
        Blog
        <i className={`fas fa-chevron-down text-[10px] transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      <div
        id="blog-mega-menu"
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[min(1080px,calc(100vw-2rem))] transition-all duration-200 ${
          open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-card shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] overflow-hidden grid grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr]">
          {/* Featured */}
          <Link
            href={postHref(featured.slug)}
            onClick={close}
            className="group relative flex flex-col justify-between p-7 bg-[#0A0A0A] text-white overflow-hidden"
          >
            <span className="pointer-events-none absolute -right-16 -bottom-16 w-56 h-56 rounded-full bg-primary/40 blur-3xl" aria-hidden="true" />
            <span className="pointer-events-none absolute right-6 top-6 text-white/10 text-7xl" aria-hidden="true">
              <i className="fas fa-quote-right" />
            </span>
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Latest article
              </span>
              <p className="mt-4 text-xl font-bold leading-snug group-hover:text-primary transition-colors">{featured.title}</p>
              <p className="mt-3 text-sm text-white/65 leading-relaxed line-clamp-3">{featured.excerpt}</p>
            </div>
            <div className="relative mt-6 flex items-center justify-between text-xs text-white/60">
              <span>
                {formatDate(featured.date)} · {featured.readMinutes} min read
              </span>
              <span className="inline-flex items-center gap-1.5 font-semibold text-white group-hover:gap-2.5 transition-all">
                Read <i className="fas fa-arrow-right text-[10px]" aria-hidden="true" />
              </span>
            </div>
          </Link>

          {/* Categories */}
          <div className="p-6 lg:p-7 flex flex-col">
            <div className="grid grid-cols-3 gap-5 lg:gap-7 flex-1">
              {CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <p className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-light-muted dark:text-dark-muted mb-3">
                    <i className={`fas ${cat.icon} text-primary text-xs`} aria-hidden="true" /> {cat.label}
                  </p>
                  <ul className="space-y-1">
                    {ordered
                      .filter((p) => p.category === cat.id && p.slug !== featured.slug)
                      .slice(0, 2)
                      .map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={postHref(p.slug)}
                            onClick={close}
                            className="group block rounded-xl p-2.5 -mx-2.5 border-l-2 border-transparent hover:border-primary hover:bg-light-card dark:hover:bg-dark-bg transition-colors"
                          >
                            <span className="block text-sm font-semibold leading-snug text-light-text dark:text-dark-text group-hover:text-primary transition-colors line-clamp-2">
                              {p.title}
                            </span>
                            <span className="block text-xs text-light-muted dark:text-dark-muted mt-1">{p.readMinutes} min read</span>
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mt-5 pt-4 border-t border-light-border dark:border-dark-border flex items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c.id}
                    href={`/blog/#${c.id}`}
                    onClick={close}
                    className="text-xs px-3 py-1 rounded-full border border-light-border dark:border-dark-border text-light-muted dark:text-dark-muted hover:border-primary hover:text-primary transition-colors"
                  >
                    {c.label}
                  </Link>
                ))}
              </div>
              <Link href="/blog/" onClick={close} className="shrink-0 text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1.5">
                All articles <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile menu: expandable "Blog" list (latest first). */
export function BlogMobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="blog-mobile-list"
        className="mobile-nav-link inline-flex items-center justify-center gap-2"
      >
        Blog
        <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div id="blog-mobile-list" className="mx-4 mt-1 mb-2 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border p-3 text-left">
          <ul className="divide-y divide-light-border dark:divide-dark-border">
            {ordered.map((p) => (
              <li key={p.slug}>
                <Link href={postHref(p.slug)} onClick={onNavigate} className="block px-2 py-2.5 hover:text-primary transition-colors">
                  <span className="block text-sm font-medium leading-snug">{p.title}</span>
                  <span className="block text-[11px] text-light-muted dark:text-dark-muted mt-0.5">
                    {CATEGORIES.find((c) => c.id === p.category)?.label} · {p.readMinutes} min read
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog/" onClick={onNavigate} className="block text-center text-sm font-semibold text-primary pt-2">
            All articles
          </Link>
        </div>
      )}
    </div>
  );
}
