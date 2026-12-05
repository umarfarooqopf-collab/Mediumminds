"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICE_GROUPS, serviceHref } from "../data/services";
import { useDropdown } from "./useDropdown";

/** Desktop "Services" nav item with a three-column mega menu (hover or click to open). */
export function ServicesMegaMenu() {
  const { open, setOpen, rootRef, show, hide } = useDropdown();

  return (
    <div ref={rootRef} className="static" onMouseEnter={show} onMouseLeave={hide}>
      <button
        type="button"
        className={`nav-link inline-flex items-center gap-1 ${open ? "text-primary" : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls="services-mega-menu"
        onClick={() => setOpen((o) => !o)}
      >
        Services
        <i className={`fas fa-chevron-down text-[10px] transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      <div
        id="services-mega-menu"
        className={`absolute left-1/2 top-full -translate-x-1/2 pt-3 w-[min(1040px,calc(100vw-2rem))] transition-all duration-200 ${
          open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"
        }`}
      >
        <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-card shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.6)] p-6 lg:p-8">
          <div className="grid grid-cols-3 gap-6 lg:gap-10">
            {SERVICE_GROUPS.map((group) => (
              <div key={group.id}>
                <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-light-muted dark:text-dark-muted mb-4">{group.label}</p>
                <ul className="space-y-1">
                  {group.services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={serviceHref(s.slug)}
                        onClick={() => setOpen(false)}
                        className="group flex items-start gap-3.5 rounded-xl p-2.5 -mx-2.5 hover:bg-light-card dark:hover:bg-dark-bg transition-colors"
                      >
                        <span className="w-10 h-10 shrink-0 rounded-xl bg-light-card dark:bg-dark-bg border border-light-border dark:border-dark-border flex items-center justify-center text-light-text dark:text-dark-text group-hover:text-primary group-hover:border-primary/40 transition-colors">
                          <i className={`fas ${s.icon} text-sm`} aria-hidden="true" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold text-light-text dark:text-dark-text group-hover:text-primary transition-colors">{s.title}</span>
                          <span className="block text-[13px] leading-snug text-light-muted dark:text-dark-muted mt-0.5">{s.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-light-border dark:border-dark-border flex justify-end">
            <Link href="/services/" onClick={() => setOpen(false)} className="text-sm font-semibold text-primary hover:underline inline-flex items-center gap-1.5">
              View all services <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Mobile menu: expandable "Services" list grouped like the desktop mega menu. */
export function ServicesMobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="w-full">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="services-mobile-list"
        className="mobile-nav-link inline-flex items-center justify-center gap-2"
      >
        Services
        <i className={`fas fa-chevron-down text-xs transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      {open && (
        <div id="services-mobile-list" className="mx-4 mt-1 mb-2 rounded-xl bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border p-4 space-y-4 text-left">
          {SERVICE_GROUPS.map((group) => (
            <div key={group.id}>
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-light-muted dark:text-dark-muted mb-2">{group.label}</p>
              <ul className="space-y-1">
                {group.services.map((s) => (
                  <li key={s.slug}>
                    <Link href={serviceHref(s.slug)} onClick={onNavigate} className="flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-light-bg dark:hover:bg-dark-bg hover:text-primary transition-colors">
                      <i className={`fas ${s.icon} w-5 text-center text-sm text-primary`} aria-hidden="true" />
                      <span className="text-sm font-medium">{s.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link href="/services/" onClick={onNavigate} className="block text-center text-sm font-semibold text-primary pt-1">
            View all services
          </Link>
        </div>
      )}
    </div>
  );
}
