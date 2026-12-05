export default function About() {
  return (
    <section id="about" className="py-20 bg-light-card dark:bg-dark-card border-y border-light-border dark:border-dark-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              The Meaning Behind <br />
              <span className="text-primary">MediumMinds</span>
            </h2>
            <p className="text-light-muted dark:text-dark-muted mb-6 leading-relaxed">
              <strong>Medium</strong> represents our diverse domains—software development, AI automation, IT systems & hardware, digital marketing, and creative production. We serve as the vital conduit bringing these disparate disciplines together.
            </p>
            <p className="text-light-muted dark:text-dark-muted leading-relaxed">
              <strong>Minds</strong> signifies the intelligence, human creativity, and relentless innovation driving our solutions. Together, we are architects of the digital tomorrow, creating impactful experiences that resonate.
            </p>
          </div>
          <div className="reveal relative" style={{ transitionDelay: "100ms" }}>
            <div className="relative w-full aspect-video md:aspect-[16/9] overflow-hidden rounded-2xl shadow-2xl border border-light-border dark:border-dark-border bg-light-bg dark:bg-dark-bg flex items-center justify-center p-8">
              <img src="/mediumminds/1.png" alt="Presentation 1" className="absolute inset-0 w-full h-full object-cover slide1" />
              <img src="/mediumminds/2.png" alt="Presentation 2" className="absolute inset-0 w-full h-full object-cover slide2" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
