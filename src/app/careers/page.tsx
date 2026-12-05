"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Careers() {
  const [modalOpen, setModalOpen] = useState(false);
  const [positionName, setPositionName] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [msg, setMsg] = useState({ text: "", type: "" });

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

  const openModal = (posName: string) => {
    setPositionName(posName);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = "auto";
    setMsg({ text: "", type: "" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMsg({ text: "", type: "" });

    const formData = new FormData(e.currentTarget);
    formData.append("position", positionName);

    try {
      const res = await fetch("/backend/submit_career.php", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (res.ok && result.status === "success") {
        setMsg({ text: result.message || "Application submitted successfully!", type: "success" });
        (e.target as HTMLFormElement).reset();
        setTimeout(() => closeModal(), 3000);
      } else {
        setMsg({ text: result.message || "Failed to submit application.", type: "error" });
      }
    } catch (error) {
      setMsg({ text: "Network error. Please try again later.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="relative pt-32 pb-20 bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border -mt-20">
        <div className="container mx-auto px-6 md:px-12 text-center reveal">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Join Our Team</h1>
          <p className="text-lg text-light-muted dark:text-dark-muted max-w-3xl mx-auto">
            At MediumMinds, we are always looking for passionate, driven, and creative individuals to help us shape the future of digital innovation.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 md:px-12 max-w-5xl">
          <div className="text-center mb-12 reveal">
            <h2 className="text-3xl font-bold mb-4">Current Openings</h2>
            <p className="text-light-muted dark:text-dark-muted">Find the perfect role that matches your skills.</p>
          </div>

          <div className="space-y-6">
            {/* Job Card 1 */}
            <div className="job-card bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl p-8 reveal">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex gap-3 mb-2 flex-wrap">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">Full-Time</span>
                    <span className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold px-3 py-1 rounded-full">Remote / Hybrid</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">MERN Stack Developer</h3>
                  <p className="text-light-muted dark:text-dark-muted mb-4 text-sm leading-relaxed">
                    We are looking for an experienced Full-Stack Developer proficient in MongoDB, Express.js, React, and Node.js to build dynamic, high-performance web applications.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <p><i className="fas fa-tools text-primary w-5"></i> <strong>Skills:</strong> React, Node.js, MongoDB, Express</p>
                    <p><i className="fas fa-briefcase text-primary w-5"></i> <strong>Experience:</strong> 2+ Years</p>
                    <p><i className="fas fa-map-marker-alt text-primary w-5"></i> <strong>Location:</strong> Peshawar / Remote</p>
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <button onClick={() => openModal("MERN Stack Developer")} className="btn-primary w-full md:w-auto px-8 py-3 whitespace-nowrap">Apply Now</button>
                </div>
              </div>
            </div>

            {/* Job Card 2 */}
            <div className="job-card bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl p-8 reveal">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex gap-3 mb-2 flex-wrap">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">Full-Time</span>
                    <span className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold px-3 py-1 rounded-full">On-Site</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">UI/UX Designer</h3>
                  <p className="text-light-muted dark:text-dark-muted mb-4 text-sm leading-relaxed">
                    Join our Studio division to create intuitive, engaging user interfaces and stunning visual experiences across web and mobile platforms.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <p><i className="fas fa-tools text-primary w-5"></i> <strong>Skills:</strong> Figma, Adobe XD, Prototyping</p>
                    <p><i className="fas fa-briefcase text-primary w-5"></i> <strong>Experience:</strong> 1-3 Years</p>
                    <p><i className="fas fa-map-marker-alt text-primary w-5"></i> <strong>Location:</strong> Islamabad</p>
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <button onClick={() => openModal("UI/UX Designer")} className="btn-primary w-full md:w-auto px-8 py-3 whitespace-nowrap">Apply Now</button>
                </div>
              </div>
            </div>

            {/* Job Card 3 */}
            <div className="job-card bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl p-8 reveal">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex gap-3 mb-2 flex-wrap">
                    <span className="bg-primary/10 text-primary text-xs font-bold px-3 py-1 rounded-full">Contract</span>
                    <span className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold px-3 py-1 rounded-full">Remote</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Digital Marketing Specialist</h3>
                  <p className="text-light-muted dark:text-dark-muted mb-4 text-sm leading-relaxed">
                    We need a data-driven marketer to handle SEO, social media ad campaigns, and brand visibility for our growing list of tech clients.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <p><i className="fas fa-tools text-primary w-5"></i> <strong>Skills:</strong> SEO, Meta Ads, Google Analytics</p>
                    <p><i className="fas fa-briefcase text-primary w-5"></i> <strong>Experience:</strong> 2+ Years</p>
                    <p><i className="fas fa-map-marker-alt text-primary w-5"></i> <strong>Location:</strong> Remote</p>
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <button onClick={() => openModal("Digital Marketing Specialist")} className="btn-primary w-full md:w-auto px-8 py-3 whitespace-nowrap">Apply Now</button>
                </div>
              </div>
            </div>

            {/* Internship Card */}
            <div className="job-card bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-xl p-8 reveal">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="flex-1">
                  <div className="flex gap-3 mb-2 flex-wrap">
                    <span className="bg-blue-500/10 text-blue-500 text-xs font-bold px-3 py-1 rounded-full">Internship</span>
                    <span className="bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs font-bold px-3 py-1 rounded-full">Remote / On-Site</span>
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Open Applications for Internships</h3>
                  <p className="text-light-muted dark:text-dark-muted mb-4 text-sm leading-relaxed">
                    We are currently accepting internship applications across all our divisions (Development, Systems & Hardware, Design, Marketing, etc.). Kickstart your career with hands-on experience on real projects.
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                    <p><i className="fas fa-tools text-primary w-5"></i> <strong>Skills:</strong> Eagerness to Learn</p>
                    <p><i className="fas fa-briefcase text-primary w-5"></i> <strong>Experience:</strong> Fresher / Student</p>
                    <p><i className="fas fa-map-marker-alt text-primary w-5"></i> <strong>Location:</strong> Peshawar / Remote</p>
                  </div>
                </div>
                <div className="w-full md:w-auto">
                  <button onClick={() => openModal("General Internship")} className="btn-primary w-full md:w-auto px-8 py-3 whitespace-nowrap">Apply for Internship</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border rounded-2xl p-6 md:p-8 w-full max-w-3xl relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button onClick={closeModal} className="absolute top-4 right-4 text-2xl text-light-muted dark:text-dark-muted hover:text-primary transition-colors">
              <i className="fas fa-times"></i>
            </button>

            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Apply for <span className="text-primary">{positionName}</span>
            </h2>
            <p className="text-light-muted dark:text-dark-muted mb-6 text-sm">Please fill out the form below to submit your application.</p>

            <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-4">
              {msg.text && (
                <div className={`p-4 rounded-md mb-4 font-medium text-sm ${msg.type === "success" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"}`}>
                  {msg.text}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Full Name *</label>
                  <input type="text" name="full_name" required className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Email Address *</label>
                  <input type="email" name="email" required className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Phone Number *</label>
                  <input type="tel" name="phone" required className="form-input" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">City/Country *</label>
                  <input type="text" name="city" required className="form-input" placeholder="e.g. Peshawar, Pakistan" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Highest Education *</label>
                  <input type="text" name="education" required className="form-input" placeholder="e.g. BS Computer Science" />
                </div>
                <div>
                  <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Years of Experience *</label>
                  <select name="experience" required className="form-input bg-transparent">
                    <option value="">Select Experience</option>
                    <option value="Fresher / Intern">Fresher / Intern</option>
                    <option value="1-3 Years">1-3 Years</option>
                    <option value="3-5 Years">3-5 Years</option>
                    <option value="5+ Years">5+ Years</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Key Skills *</label>
                <input type="text" name="skills" required placeholder="e.g., React, Node.js, PHP, Figma" className="form-input" />
              </div>

              <div>
                <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Cover Letter / Message</label>
                <textarea name="message" rows={4} className="form-input" placeholder="Tell us why you are a great fit..."></textarea>
              </div>

              <div>
                <label className="block text-sm text-light-muted dark:text-dark-muted mb-1 font-semibold">Upload CV/Resume (PDF/DOC/DOCX) *</label>
                <input type="file" name="resume" accept=".pdf,.doc,.docx" required className="form-input !p-2 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary/10 file:text-primary hover:file:bg-primary/20" />
                <p className="text-xs text-light-muted dark:text-dark-muted mt-1">Maximum file size: 5MB</p>
              </div>

              <div className="pt-4">
                <button type="submit" disabled={isSubmitting} className={`btn-form-submit w-full md:w-auto px-10 ${isSubmitting ? "opacity-75 cursor-not-allowed" : ""}`}>
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
