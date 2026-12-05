"use client";

import { useEffect } from "react";
import Link from "next/link";

const teamMembers = [
  {
    name: "Umar Farooq",
    role: "Executive Director",
    image: "/team/umar.jpeg",
    linkedin: "https://www.linkedin.com/in/imumarkh/",
    twitter: "#",
  },
  {
    name: "Abdullah Orakzai",
    role: "Director",
    image: "/team/abdullah.jpeg",
    linkedin: "https://www.linkedin.com/in/abdullahokz/",
    twitter: "#",
  },
  {
    name: "Muhammad Uzair",
    role: "MERN Stack Developer",
    image: "/team/uzair.jpeg",
    linkedin: "https://www.linkedin.com/in/muhammad-uzair-khattak-11668a220/",
    twitter: "#",
  },
  {
    name: "Muhammad Hamad",
    role: "Agentic AI Engineer",
    image: "/team/hamad.jpeg",
    linkedin: "https://www.linkedin.com/in/devhammad0/",
    twitter: "#",
  },
  {
    name: "Ihtashal Ul Haq",
    role: "Social Media Manager",
    image: "/team/social_media_manager.jpeg",
    linkedin: "#",
    twitter: "#",
  },
  {
    name: "Abid Rehman",
    role: "Mobile Apps Developer",
    image: "/team/abid.jpg",
    linkedin: "#",
    twitter: "#",
  },

];

export default function TeamPage() {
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
      <section className="relative pt-32 pb-20 bg-light-bg dark:bg-dark-bg border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center reveal">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-light-text dark:text-white">
            Our Leadership & <span className="text-primary">Team</span>
          </h1>
          <p className="text-lg text-light-muted dark:text-gray-400 max-w-3xl mx-auto">
            Meet the passionate minds behind MediumMinds who are shaping the
            future of digital innovation.
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-light-text dark:text-white">
              The Team
            </h2>
            <p className="text-light-muted dark:text-gray-400 max-w-2xl mx-auto">
              A diverse group of talented professionals united by a shared
              vision.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
            {teamMembers.map((member, index) => (
              <div
                key={member.name}
                className="bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <Link
                      href={member.linkedin}
                      target="_blank"
                      className="text-white hover:text-[#ff5722] transition-colors"
                    >
                      <i className="fab fa-linkedin text-lg"></i>
                    </Link>
                    <Link
                      href={member.twitter}
                      target="_blank"
                      className="text-white hover:text-[#ff5722] transition-colors"
                    >
                      <i className="fab fa-twitter text-lg"></i>
                    </Link>
                  </div>
                </div>
                <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">
                  {member.role}
                </p>
                <h3 className="text-light-text dark:text-white text-xl font-bold">{member.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-light-card dark:bg-dark-card border-y border-light-border dark:border-dark-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-light-text dark:text-white">
              Why Work With Us?
            </h2>
            <p className="text-light-muted dark:text-gray-400 max-w-2xl mx-auto">
              At MediumMinds, we foster a culture of growth, innovation, and
              collaboration.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "fas fa-chart-line",
                title: "Growth Culture",
                desc: "Continuous learning opportunities with mentorship, workshops, and access to the latest technologies.",
              },
              {
                icon: "fas fa-users",
                title: "Diverse Team",
                desc: "A collaborative environment where ideas from different backgrounds come together to create something extraordinary.",
              },
              {
                icon: "fas fa-laptop-code",
                title: "Cutting-Edge Projects",
                desc: "Work on impactful projects involving AI, web platforms, mobile apps, and creative campaigns.",
              },
            ].map((item, index) => (
              <div
                key={item.title}
                className="bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border rounded-2xl p-8 text-center reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-16 h-16 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-3xl mx-auto mb-6">
                  <i className={item.icon}></i>
                </div>
                <h3 className="text-xl font-bold text-light-text dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-light-muted dark:text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary text-white text-center">
        <div className="container mx-auto px-6 md:px-12 reveal">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Want to join the team?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            We&apos;re always looking for talented individuals to help us shape
            the future.
          </p>
          <Link
            href="/careers"
            className="inline-block bg-white text-primary font-bold py-4 px-10 rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)]"
          >
            View Open Positions
          </Link>
        </div>
      </section>
    </>
  );
}
