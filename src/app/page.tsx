"use client";

import { useEffect } from "react";
import Hero from "../components/Hero";
import About from "../components/About";
import DivisionsSection from "../components/DivisionsSection";
import Team from "../components/Team";
import Work from "../components/Work";
import Contact from "../components/Contact";
import FAQ from "../components/FAQ";

export default function Home() {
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
      <Hero />
      <About />
      <DivisionsSection />
      <Team />
      <Work />
      <Contact />
      <FAQ />
    </>
  );
}
