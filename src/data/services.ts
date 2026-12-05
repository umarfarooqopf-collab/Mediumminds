// Single source for the Services menu (Header) and the /services page.
// Titles and descriptions are the approved MediumMinds service copy.

export interface Service {
  slug: string;
  title: string;
  description: string;
  /** Font Awesome 6 icon class (solid) */
  icon: string;
}

export interface ServiceGroup {
  id: string;
  label: string;
  services: Service[];
}

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: "build-deploy",
    label: "Build & Deploy",
    services: [
      { slug: "software-development", title: "Software Development", description: "Bespoke products and platforms, engineered for your business.", icon: "fa-code" },
      { slug: "ai-data-solutions", title: "AI & Data Solutions", description: "Bring generative and applied AI safely into your workflows.", icon: "fa-brain" },
      { slug: "mobile-app-development", title: "Mobile App Development", description: "Cross-platform and native apps that delight and scale.", icon: "fa-mobile-screen" },
      { slug: "domain-cloud-hosting", title: "Domain & Cloud Hosting", description: "Reliable domains and cloud hosting for businesses of every size.", icon: "fa-cloud" },
    ],
  },
  {
    id: "grow-protect",
    label: "Grow & Protect",
    services: [
      { slug: "digital-marketing-services", title: "Digital Marketing Services", description: "Growth marketing for B2B and SaaS — built on SEO, content and paid.", icon: "fa-bullhorn" },
      { slug: "data-security-services", title: "Data Security Services", description: "Protect your business with proactive, layered security.", icon: "fa-shield-halved" },
      { slug: "career-consultation", title: "Career Consultation", description: "Find your direction in tech — with experienced mentors.", icon: "fa-compass" },
      { slug: "launching-space", title: "Launching Space", description: "A launchpad for IT students — projects, mentors and opportunities.", icon: "fa-rocket" },
    ],
  },
  {
    id: "training-programs",
    label: "Training & Programs",
    services: [
      { slug: "high-tech-trainings", title: "High Tech Trainings", description: "Professional training in high-demand tech skills.", icon: "fa-graduation-cap" },
      { slug: "navttc-training-program", title: "NAVTTC Training Program", description: "Government-recognized vocational training programs.", icon: "fa-award" },
      { slug: "pseb-internship-program", title: "PSEB Internship Program", description: "Pakistan Software Export Board internship opportunities.", icon: "fa-briefcase" },
      { slug: "kpitb-internship-program", title: "KPITB Internship Program", description: "Khyber Pakhtunkhwa IT Board internship opportunities.", icon: "fa-handshake" },
    ],
  },
];

export const serviceHref = (slug: string) => `/services/#${slug}`;
