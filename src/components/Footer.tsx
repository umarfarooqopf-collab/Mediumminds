"use client";

import Link from "next/link";
import { useTheme } from "next-themes";
import { useState, useEffect } from "react";

export default function Footer() {
  const { theme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const currentTheme = theme === "system" ? systemTheme : theme;
  const isDark = currentTheme === "dark";

  return (
    <footer id="site-footer" className="bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border pt-16 pb-8">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img
                id="footer-logo-img"
                src={
                  mounted && isDark
                    ? "/logos/darklogo.png?v=2"
                    : "/logos/lightlogo.png?v=2"
                }
                alt="MediumMinds Logo"
                className="h-8"
              />
              <span className="font-bold text-xl tracking-tight">MediumMinds</span>
            </div>
            <p className="text-light-muted dark:text-dark-muted max-w-sm">
              Connecting Ideas, Technology and Creative Minds to build the digital future.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-light-muted dark:text-dark-muted">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/divisions" className="hover:text-primary transition-colors">
                  Divisions
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-primary transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-primary transition-colors">
                  Careers
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-light-muted dark:text-dark-muted">
              <li>
                <a href="mailto:info@mediumminds.com" className="hover:text-primary transition-colors">info@mediumminds.com</a>
              </li>
              <li>+92 313 9833396</li>
              <li className="flex gap-4 mt-4">
                <a href="#" className="text-xl hover:text-primary transition-colors">
                  <i className="fab fa-twitter"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/mediumminds/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl hover:text-primary transition-colors"
                >
                  <i className="fab fa-linkedin"></i>
                </a>
                <a
                  href="https://www.instagram.com/medium.minds?igsh=OHZqdnRiYXBmMjlx&utm_source"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl hover:text-primary transition-colors"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a
                  href="https://www.youtube.com/@Mediumminds-pk"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="MediumMinds on YouTube"
                  className="text-xl hover:text-primary transition-colors"
                >
                  <i className="fab fa-youtube"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center text-light-muted dark:text-dark-muted text-sm pt-8 border-t border-light-border dark:border-dark-border">
          &copy; {new Date().getFullYear()} MediumMinds. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
