import Link from "next/link";

const projects = [
  {
    name: "Collective Alliance for the Rights of Indigenous Persons with Disabilities",
    shortName: "CARIPD",
    category: "Web Development",
    website: "https://www.caripd.org/",
    image: "/projects/caripd.png",
  },
  {
    name: "Youth Awareness and Development Organization (YADO)",
    shortName: "YADO",
    category: "Digital Solutions",
    website: "https://y-ado.org/",
    image: "/projects/yado.png",
  },
  {
    name: "Pak Development Mission (PDM)",
    shortName: "PDM",
    category: "Web & Tech Partnership",
    website: "https://pdmission.org/",
    image: "/projects/pdmission.png",
  },
  {
    name: "Mentova",
    shortName: "Mentova",
    category: "Web Development",
    website: "https://mentova.org/",
    image: "/projects/Mentova.png",
  },
  {
    name: "Sentinel Global Consulting",
    shortName: "Sentinel",
    category: "Web Development",
    website: "https://www.sentinelglobalconsulting.com/",
    image: "/projects/Sentinel.png"
  },
  {
    name: "Hospital Management System",
    shortName: "HMS",
    category: "Healthcare Management Software",
    website: "https://hms.mediumminds.com/",
    image: "/projects/hms.png",
    badge: { label: "Software", icon: "fa-laptop-medical" },
    cardLink: true,
  },
  {
    name: "FAS Engineering",
    shortName: "FAS Engineering",
    category: "Engineering & Consulting Website",
    website: "https://www.fasengg.com/",
    image: "/projects/fasengg.png",
    badge: { label: "Website", icon: "fa-globe" },
    cardLink: true,
  },
];

type Project = {
  name: string;
  shortName: string;
  category: string;
  website: string;
  image: string;
  badge?: { label: string; icon: string };
  cardLink?: boolean;
};

const defaultBadge = { label: "NGO", icon: "fa-hand-holding-heart" };

export default function Work() {
  return (
    <section id="work" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Previous Work & Projects</h2>
          <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">
            Explore our portfolio of successful collaborations and innovative solutions.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {(projects as Project[]).map((project, index) => {
            const badge = project.badge ?? defaultBadge;
            return (
              <div
                key={project.shortName}
                className="project-card reveal group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {project.cardLink ? (
                  <a
                    href={project.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    className="block aspect-video w-full overflow-hidden"
                  >
                    <img
                      src={project.image}
                      alt={project.shortName}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    />
                  </a>
                ) : (
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.shortName}
                      className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="project-overlay flex flex-col justify-center items-center text-center p-6">
                  {project.cardLink && (
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${project.name} (opens in a new tab)`}
                      tabIndex={-1}
                      className="absolute inset-0 z-0"
                    />
                  )}
                  <span className={`inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-300 text-xs font-bold px-2.5 py-0.5 rounded-full mb-2 border border-emerald-500/30${project.cardLink ? " pointer-events-none" : ""}`}>
                    <i className={`fas ${badge.icon} text-[10px]`}></i> {badge.label}
                  </span>
                  <h3 className={`text-lg md:text-xl font-bold text-white mb-1 line-clamp-2${project.cardLink ? " pointer-events-none" : ""}`}>
                    {project.name}
                  </h3>
                  <p className={`text-xs text-gray-300 mb-4${project.cardLink ? " pointer-events-none" : ""}`}>{project.category}</p>
                  <div className="relative z-10 flex items-center gap-2">
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary hover:bg-primary-hover text-white text-xs font-semibold transition-all duration-300 shadow-md hover:scale-105"
                    >
                      <span>Visit Website</span>
                      <i className="fas fa-external-link-alt text-[10px]"></i>
                    </a>
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                    >
                      <span>Details</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
