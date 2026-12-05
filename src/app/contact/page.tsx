"use client";

import { useState, useEffect } from "react";

export default function ContactPage() {
  const [contactMsg, setContactMsg] = useState({ text: "", type: "" });
  const [appMsg, setAppMsg] = useState({ text: "", type: "" });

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

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/backend/submit_contact.php", { method: "POST", body: formData });
      const result = await res.json();
      if (res.ok && result.status === "success") {
        setContactMsg({ text: result.message || "Message sent successfully!", type: "success" });
        (e.target as HTMLFormElement).reset();
      } else {
        setContactMsg({ text: result.message || "Could not send message.", type: "error" });
      }
    } catch { setContactMsg({ text: "Error sending message.", type: "error" }); }
    setTimeout(() => setContactMsg({ text: "", type: "" }), 5000);
  };

  const handleAppSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    try {
      const res = await fetch("/backend/submit_application.php", { method: "POST", body: formData });
      const result = await res.json();
      if (res.ok && result.status === "success") {
        setAppMsg({ text: result.message || "Application submitted successfully!", type: "success" });
        (e.target as HTMLFormElement).reset();
      } else {
        setAppMsg({ text: result.message || "Could not submit application.", type: "error" });
      }
    } catch { setAppMsg({ text: "Error submitting application.", type: "error" }); }
    setTimeout(() => setAppMsg({ text: "", type: "" }), 5000);
  };

  return (
    <>
      <section className="relative pt-32 pb-20 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center reveal">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Get In <span className="text-primary">Touch</span></h1>
          <p className="text-lg text-light-muted dark:text-dark-muted max-w-3xl mx-auto">Whether you want to start a project, apply for a position, or collaborate, we&apos;re here for you.</p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: "fas fa-envelope", title: "Email Us", info: "contact@mediumminds.com", sub: "We reply within 24 hours" },
              { icon: "fas fa-phone", title: "Call Us", info: "+92 313 9833396", sub: "Mon - Fri, 9AM - 6PM" },
              { icon: "fas fa-map-marker-alt", title: "Visit Us", info: "Peshawar, Pakistan", sub: "By appointment only" },
            ].map((card, i) => (
              <div key={card.title} className="division-card text-center reveal" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="card-icon mx-auto"><i className={card.icon}></i></div>
                <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                <p className="text-primary font-semibold mb-1">{card.info}</p>
                <p className="text-light-muted dark:text-dark-muted text-sm">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Forms */}
      <section className="py-16 bg-light-card dark:bg-dark-card border-y border-light-border dark:border-dark-border">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="form-container reveal flex flex-col h-full">
              <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
              <form onSubmit={handleContactSubmit} className="flex flex-col flex-grow space-y-4">
                {contactMsg.text && (
                  <div className={`p-4 rounded-md mb-4 font-medium ${contactMsg.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{contactMsg.text}</div>
                )}
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="contact-name">Name</label>
                  <input type="text" id="contact-name" name="name" required className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="contact-email">Email</label>
                  <input type="email" id="contact-email" name="email" required className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="contact-message">Message</label>
                  <textarea id="contact-message" name="message" rows={4} required className="form-input"></textarea>
                </div>
                <button type="submit" className="btn-form-submit">Send Message</button>
              </form>
            </div>
            {/* Registration Form */}
            <div className="form-container reveal flex flex-col h-full" style={{ animationDelay: "0.2s" }}>
              <h3 className="text-2xl font-bold mb-6">Collaboration & Registration</h3>
              <form onSubmit={handleAppSubmit} className="flex flex-col flex-grow space-y-4">
                {appMsg.text && (
                  <div className={`p-4 rounded-md mb-4 font-medium ${appMsg.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>{appMsg.text}</div>
                )}
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="app-name">Full Name</label>
                  <input type="text" id="app-name" name="full_name" required className="form-input" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="app-email">Email</label>
                    <input type="email" id="app-email" name="email" required className="form-input" />
                  </div>
                  <div>
                    <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="app-phone">Phone</label>
                    <input type="tel" id="app-phone" name="phone" required className="form-input" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="app-type">Type</label>
                  <select id="app-type" name="type" required className="form-input">
                    <option value="">Select an option</option>
                    <option value="Collaboration">Collaboration</option>
                    <option value="MOU">MOU</option>
                    <option value="Job">Job / Position</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1" htmlFor="app-message">Message / Details</label>
                  <textarea id="app-message" name="message" rows={3} required className="form-input"></textarea>
                </div>
                <button type="submit" className="btn-form-submit">Submit Application</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
