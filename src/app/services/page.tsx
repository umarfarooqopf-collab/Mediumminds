"use client";

import { useEffect } from "react";
import Link from "next/link";
import { SERVICE_GROUPS } from "../../data/services";

export default function ServicesPage() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
    );
    revealElements.forEach((el) => observer.observe(el));

    // Opening /services/#slug from the menu: reveal and highlight the chosen service.
    const highlight = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      if (!el) return;
      document.querySelectorAll(".reveal").forEach((r) => r.classList.add("active"));
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("ring-2", "ring-primary");
      setTimeout(() => el.classList.remove("ring-2", "ring-primary"), 2000);
    };
    highlight();
    window.addEventListener("hashchange", highlight);

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
      window.removeEventListener("hashchange", highlight);
    };
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center reveal">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-lg text-light-muted dark:text-dark-muted max-w-3xl mx-auto">
            Build &amp; Deploy, Grow &amp; Protect, and Training &amp; Programs — explore everything MediumMinds offers.
          </p>
        </div>
      </section>

      {/* Service groups */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12 space-y-20">
          {SERVICE_GROUPS.map((group) => (
            <div key={group.id} id={group.id} className="scroll-mt-28">
              <div className="mb-10 reveal">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-2">{group.label}</p>
                <div className="h-0.5 w-16 bg-primary/60 rounded-full" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {group.services.map((s, i) => (
                  <article
                    key={s.slug}
                    id={s.slug}
                    className="service-card reveal scroll-mt-28 flex flex-col transition-shadow"
                    style={{ transitionDelay: `${i * 80}ms` }}
                  >
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                      <i className={`fas ${s.icon} text-2xl`} aria-hidden="true" />
                    </div>
                    <h2 className="text-xl font-bold mb-3">{s.title}</h2>
                    <p className="text-light-muted dark:text-dark-muted leading-relaxed">{s.description}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-6 md:px-12 reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Have a project in mind?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">Let&apos;s collaborate and create something amazing together.</p>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
