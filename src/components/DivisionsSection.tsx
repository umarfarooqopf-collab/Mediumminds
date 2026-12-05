import Link from "next/link";

export default function DivisionsSection() {
  return (
    <section id="divisions" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Divisions</h2>
          <p className="text-light-muted dark:text-dark-muted max-w-2xl mx-auto">
            Discover the six pillars of MediumMinds that drive our comprehensive digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="division-card reveal" style={{ animationDelay: "0.1s" }}>
            <div className="card-icon"><i className="fas fa-palette"></i></div>
            <h3 className="text-xl font-bold mb-3">MediumMinds Studio</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">Creative production, branding, UI/UX design, and visual storytelling.</p>
          </div>
          <div className="division-card reveal" style={{ animationDelay: "0.2s" }}>
            <div className="card-icon"><i className="fas fa-lightbulb"></i></div>
            <h3 className="text-xl font-bold mb-3">MediumMinds Solutions</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">Strategic consulting, digital marketing, and business problem-solving.</p>
          </div>
          <div className="division-card reveal" style={{ animationDelay: "0.3s" }}>
            <div className="card-icon"><i className="fas fa-code"></i></div>
            <h3 className="text-xl font-bold mb-3">MediumMinds Technologies</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">Software development, AI, automation, and robust web/mobile architectures.</p>
          </div>
          <div className="division-card reveal" style={{ animationDelay: "0.4s" }}>
            <div className="card-icon"><i className="fas fa-flask"></i></div>
            <h3 className="text-xl font-bold mb-3">MediumMinds Creative Lab</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">Experimental projects, R&D, and cutting-edge interactive experiences.</p>
          </div>
          <div className="division-card reveal" style={{ animationDelay: "0.5s" }}>
            <div className="card-icon"><i className="fas fa-graduation-cap"></i></div>
            <h3 className="text-xl font-bold mb-3">MediumMinds for Trainings</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">Professional courses, interactive workshops, and comprehensive skill-building training programs.</p>
          </div>
          <div className="division-card reveal" style={{ animationDelay: "0.6s" }}>
            <div className="card-icon"><i className="fas fa-network-wired"></i></div>
            <h3 className="text-xl font-bold mb-3">MediumMinds Systems & Hardware</h3>
            <p className="text-sm text-light-muted dark:text-dark-muted">Commercial IT equipment supply, networking setup, and workplace tech infrastructure.</p>
          </div>
        </div>

        <div className="text-center mt-12 reveal" style={{ animationDelay: "0.7s" }}>
          <Link href="/divisions" className="btn-secondary px-8 py-3">View Detailed Divisions</Link>
        </div>
      </div>
    </section>
  );
}
