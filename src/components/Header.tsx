"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { ServicesMegaMenu, ServicesMobileMenu } from "./ServicesMenu";
import { BlogMegaMenu, BlogMobileMenu } from "./BlogMenu";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <header
      id="header"
      className={`fixed w-full top-0 z-50 transition-all duration-300 shadow-[0_6px_16px_-6px_rgba(15,23,42,0.12)] dark:shadow-[0_1px_0_var(--color-dark-border),0_6px_16px_-6px_rgba(0,0,0,0.55)] ${
        isScrolled
          ? "bg-light-bg dark:bg-dark-bg py-3"
          : "bg-transparent py-4 lg:py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="flex items-center gap-2 group" onClick={closeMenu}>
          <img
            id="logo-img"
            src={
              mounted && isDark
                ? "/logos/darklogo.png?v=2"
                : "/logos/lightlogo.png?v=2"
            }
            alt="MediumMinds Logo"
            className="h-8 md:h-10 w-auto object-contain flex-shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-bold text-xl tracking-tight"></span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-8">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/about" className="nav-link">About</Link>
          <ServicesMegaMenu />
          <Link href="/divisions" className="nav-link">Divisions</Link>
          <Link href="/team" className="nav-link">Team</Link>
          <Link href="/work" className="nav-link">Work</Link>
          <BlogMegaMenu />
          <Link href="/careers" className="nav-link">Careers</Link>
          <Link href="/contact" className="nav-link">Contact</Link>

          <Link href="/contact" className="btn-primary">
            Get Started
          </Link>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-light-border dark:hover:bg-dark-border transition-colors duration-300"
            aria-label="Toggle Dark Mode"
          >
            {mounted && isDark ? (
              <i className="fas fa-sun text-lg"></i>
            ) : (
              <i className="fas fa-moon text-lg"></i>
            )}
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden text-2xl p-2"
          aria-label="Toggle Mobile Menu"
        >
          <i className="fas fa-bars"></i>
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        id="mobile-menu"
        className={`${
          mobileMenuOpen ? "flex" : "hidden"
        } lg:hidden absolute top-full left-0 w-full max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain bg-light-bg dark:bg-dark-bg border-b border-light-border dark:border-dark-border shadow-lg py-4 flex-col items-center gap-4 transition-all`}
      >
        <Link href="/" className="mobile-nav-link" onClick={closeMenu}>Home</Link>
        <Link href="/about" className="mobile-nav-link" onClick={closeMenu}>About</Link>
        <ServicesMobileMenu onNavigate={closeMenu} />
        <Link href="/divisions" className="mobile-nav-link" onClick={closeMenu}>Divisions</Link>
        <Link href="/team" className="mobile-nav-link" onClick={closeMenu}>Team</Link>
        <Link href="/work" className="mobile-nav-link" onClick={closeMenu}>Work</Link>
        <BlogMobileMenu onNavigate={closeMenu} />
        <Link href="/careers" className="mobile-nav-link" onClick={closeMenu}>Careers</Link>
        <Link href="/contact" className="mobile-nav-link" onClick={closeMenu}>Contact</Link>
        <Link href="/contact" className="btn-primary w-11/12 text-center" onClick={closeMenu}>
          Get Started
        </Link>
        <button
          onClick={toggleTheme}
          className="p-2 w-full flex justify-center items-center gap-2 border-t border-light-border dark:border-dark-border mt-2 pt-4"
        >
          {mounted && isDark ? (
            <i className="fas fa-sun text-lg"></i>
          ) : (
            <i className="fas fa-moon text-lg"></i>
          )}
          <span>Switch Theme</span>
        </button>
      </div>
    </header>
  );
}
