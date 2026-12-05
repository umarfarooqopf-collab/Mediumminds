"use client";

import { useEffect } from "react";
import Link from "next/link";

const projects = [
  {
    name: "Collective Alliance for the Rights of Indigenous Persons with Disabilities",
    shortName: "CARIPD",
    category: "Web Development",
    clientType: "NGO",
    website: "https://www.caripd.org/",
    image: "/projects/caripd.png",
    description: "A comprehensive web platform designed to advocate and support the rights of indigenous persons with disabilities.",
  },
  {
    name: "Youth Awareness and Development Organization (YADO)",
    shortName: "YADO",
    category: "Digital Solutions",
    clientType: "NGO",
    website: "https://y-ado.org/",
    image: "/projects/yado.png",
    description: "A digital solution empowering youth-focused initiatives with a modern web presence and community engagement tools.",
  },
  {
    name: "Pak Development Mission (PDM)",
    shortName: "PDM",
    category: "Web & Tech Partnership",
    clientType: "NGO",
    website: "https://pdmission.org/",
    image: "/projects/pdmission.png",
    description: "A technology partnership delivering a full-featured website and digital strategy for a leading development organization.",
  },
  {
    name: "Asia Pacific Indigenous Women and Girls with Disabilities Network",
    shortName: "APIWGDN",
    category: "Web & Tech Partnership",
    clientType: "NGO",
    website: "https://apiwdn.org/",
    image: "/projects/apiedn.png",
    description: "A technology partnership delivering a full-featured website and digital strategy for a leading development organization.",
  },
  {
    name: "Mentova",
    shortName: "Mentova",
    category: "Web Development",
    clientType: "Consultancy",
    website: "https://mentova.org/",
    image: "/projects/Mentova.png",
    description: "A technology partnership delivering a full-featured website and digital strategy for a leading consultancy.",
  },
  {
    name: "Sentinel Global Consulting",
    shortName: "Sentinel",
    category: "Web Development",
    clientType: "Consultancy",
    website: "https://www.sentinelglobalconsulting.com/",
    image: "/projects/Sentinel.png",
    description: "A technology partnership delivering a full-featured website and digital strategy for a leading consultancy.",
  },
  {
    name: "Hospital Management System",
    shortName: "HMS",
    category: "Healthcare Management Software",
    clientType: "Software Development",
    website: "https://hms.mediumminds.com/",
    image: "/projects/hms.png",
    description: "A centralized hospital management solution designed to streamline hospital operations, patient registration, appointments, medical records, and administrative workflows.",
    features: ["Patient Registration", "Appointments", "Medical Records", "Administrative Workflows"],
  },
  {
    name: "FAS Engineering",
    shortName: "FAS Engineering",
    category: "Engineering & Consulting Website",
    clientType: "Website Development",
    website: "https://www.fasengg.com/",
    image: "/projects/fasengg.png",
    description: "A professional corporate website developed for FAS Engineering, showcasing its engineering consultancy services, company profile, projects, and professional capabilities.",
    features: ["Engineering Consultancy Services", "Company Profile", "Projects Showcase"],
  },
];

const defaultFeatures = ["Responsive Design", "Modern Tech Stack", "SEO Optimized"];

export default function WorkPage() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("active"); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    revealElements.forEach((el) => observer.observe(el));
    return () => { revealElements.forEach((el) => observer.unobserve(el)); };
  }, []);

  return (
    <>
      <section className="relative pt-32 pb-20 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center reveal">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our <span className="text-primary">Work</span> & Projects</h1>
          <p className="text-lg text-light-muted dark:text-dark-muted max-w-3xl mx-auto">Explore our portfolio of successful collaborations and innovative solutions.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
            <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">Each project represents our commitment to excellence and delivering impactful results.</p>
          </div>
          <div className="space-y-16">
            {projects.map((project, index) => (
              <div key={project.shortName} className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} items-center gap-12 reveal`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="lg:w-1/2 w-full">
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${project.shortName} website`}
                    className="block rounded-2xl overflow-hidden shadow-2xl border border-light-border dark:border-dark-border aspect-video group transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(255,94,44,0.15)] relative"
                  >
                    <img src={project.image} alt={project.shortName} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-gray-900 font-semibold text-sm shadow-xl backdrop-blur-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <i className="fas fa-globe text-primary"></i> Visit Live Website <i className="fas fa-arrow-right text-xs"></i>
                      </span>
                    </div>
                  </a>
                </div>
                <div className="lg:w-1/2 w-full">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">{project.category}</span>
                    <span className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/20 flex items-center gap-1.5">
                      {project.clientType}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">{project.name}</h3>
                  <p className="text-light-muted dark:text-dark-muted text-lg leading-relaxed mb-6">{project.description}</p>
                  <div className="space-y-3 mb-8">
                    {(("features" in project && project.features) || defaultFeatures).map((f) => (
                      <div key={f} className="division-feature"><i className="fas fa-check-circle division-feature-icon"></i><span className="font-medium">{f}</span></div>
                    ))}
                  </div>
                  <div>
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 group"
                    >
                      <span>Visit Website</span>
                      <i className="fas fa-external-link-alt text-xs transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"></i>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-card dark:bg-dark-card border-y border-light-border dark:border-dark-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[{ number: "10+", label: "Projects Delivered" }, { number: "15+", label: "Happy Clients" }, { number: "5+", label: "Team Members" }, { number: "3+", label: "Years Experience" }].map((stat, i) => (
              <div key={stat.label} className="reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <h3 className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</h3>
                <p className="text-light-muted dark:text-dark-muted font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-6 md:px-12 reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Have a project in mind?</h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">Let&apos;s collaborate and create something amazing together.</p>
          <Link href="/contact" className="inline-block bg-white text-primary font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]">Start a Conversation</Link>
        </div>
      </section>
    </>
  );
}
