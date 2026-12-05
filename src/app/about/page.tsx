"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function AboutPage() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const revealOptions = {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target);
        }
      });
    }, revealOptions);

    revealElements.forEach((el) => {
      revealOnScroll.observe(el);
    });

    return () => {
      revealElements.forEach((el) => revealOnScroll.unobserve(el));
    };
  }, []);

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-20 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center reveal">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            About <span className="text-primary">MediumMinds</span>
          </h1>
          <p className="text-lg text-light-muted dark:text-dark-muted max-w-3xl mx-auto">
            We are a multi-division digital company bridging the gap between
            innovation and reality. From AI solutions to creative production, we
            build the future.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 reveal">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                The Meaning Behind{" "}
                <span className="text-primary">MediumMinds</span>
              </h2>
              <p className="text-light-muted dark:text-dark-muted mb-6 text-lg leading-relaxed">
                <strong>Medium</strong> represents our diverse domains—software
                development, AI automation, IT systems & hardware, digital
                marketing, and creative production. We serve as the vital conduit
                bringing these disparate disciplines together.
              </p>
              <p className="text-light-muted dark:text-dark-muted text-lg leading-relaxed">
                <strong>Minds</strong> signifies the intelligence, human
                creativity, and relentless innovation driving our solutions.
                Together, we are architects of the digital tomorrow, creating
                impactful experiences that resonate.
              </p>
            </div>
            <div
              className="lg:w-1/2 reveal"
              style={{ transitionDelay: "200ms" }}
            >
              <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-2xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg flex items-center justify-center p-8">
                <img
                  src="/mediumminds/1.png"
                  alt="Presentation 1"
                  className="absolute inset-0 w-full h-full object-cover slide1"
                />
                <img
                  src="/mediumminds/2.png"
                  alt="Presentation 2"
                  className="absolute inset-0 w-full h-full object-cover slide2"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-light-card dark:bg-dark-card border-y border-light-border dark:border-dark-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">
              Guiding principles that drive every decision we make.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="division-card reveal">
              <div className="card-icon">
                <i className="fas fa-bullseye"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-light-muted dark:text-dark-muted leading-relaxed">
                To empower businesses with innovative digital solutions by
                combining cutting-edge technology, creative design, and
                strategic thinking. We bridge the gap between ideas and
                execution, delivering measurable results that drive growth.
              </p>
            </div>
            <div
              className="division-card reveal"
              style={{ transitionDelay: "100ms" }}
            >
              <div className="card-icon">
                <i className="fas fa-eye"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-light-muted dark:text-dark-muted leading-relaxed">
                To become a globally recognized digital innovation hub that
                transforms industries through technology, creativity, and human
                ingenuity. We envision a future where every business has access
                to world-class digital solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Core Values
            </h2>
            <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">
              The principles that define who we are and how we work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "fas fa-rocket",
                title: "Innovation",
                desc: "We constantly push boundaries and explore new technologies to deliver cutting-edge solutions.",
              },
              {
                icon: "fas fa-handshake",
                title: "Collaboration",
                desc: "We believe in the power of teamwork—both within our team and with our clients.",
              },
              {
                icon: "fas fa-gem",
                title: "Quality",
                desc: "Every project we deliver meets the highest standards of excellence and craftsmanship.",
              },
              {
                icon: "fas fa-heart",
                title: "Passion",
                desc: "We are deeply passionate about technology, design, and creating meaningful digital experiences.",
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="division-card reveal text-center"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="card-icon mx-auto">
                  <i className={value.icon}></i>
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-light-muted dark:text-dark-muted text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-6 md:px-12 reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">
            Ready to build something great?
          </h2>
          <Link
            href="/contact"
            className="inline-block bg-white text-primary font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            Get In Touch
          </Link>
        </div>
      </section>
    </>
  );
}
