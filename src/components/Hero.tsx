"use client";

import { useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-20 pb-12 overflow-hidden -mt-20"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Interactive Cursor Glow */}
      <div
        className="absolute pointer-events-none z-0 transition-opacity duration-500 ease-out"
        style={{
          inset: "-200px", // Expand beyond the container to prevent clipping at edges
          background: `radial-gradient(600px circle at ${mousePosition.x + 200}px ${mousePosition.y + 200}px, rgba(255, 94, 44, 0.15), transparent 40%)`,
          opacity: isHovering ? 1 : 0,
        }}
      />

      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-slide-up"
          style={{ animationDelay: "0.1s" }}
        >
          Connecting Ideas, Technology <br className="hidden md:block" /> and <span className="text-primary">Creative Minds</span>
        </h1>
        <p
          className="text-lg md:text-xl text-light-muted dark:text-dark-muted max-w-3xl mx-auto mb-10 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
        >
          MediumMinds is an IT company providing AI solutions, software development, digital marketing, web development, and professional IT training services.        </p>
        <div
          className="flex flex-col sm:flex-row justify-center items-center gap-4 animate-slide-up"
          style={{ animationDelay: "0.3s" }}
        >
          <Link href="#divisions" className="btn-primary px-8 py-4 text-lg w-full sm:w-auto">
            Explore Solutions
          </Link>
          <Link href="#work" className="btn-secondary px-8 py-4 text-lg w-full sm:w-auto">
            Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
