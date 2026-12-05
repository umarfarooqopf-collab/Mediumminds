import Link from "next/link";

export default function Team() {
  return (
    <section id="team" className="py-24 bg-[#0d0d0f] border-y border-dark-border">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16 reveal">
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">Our Leadership & Team</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Meet the minds behind MediumMinds.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center">
          {/* Team Member 1 */}
          <div className="bg-[#141416] rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]">
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
              <img src="/team/umar.jpeg" alt="Umar Farooq - CEO" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Link href="https://www.linkedin.com/in/imumarkh/" target="_blank" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-linkedin text-lg"></i></Link>
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-twitter text-lg"></i></Link>
              </div>
            </div>
            <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">Executive Director</p>
            <h3 className="text-white text-xl font-bold">Umar Farooq</h3>
          </div>
          {/* Team Member 2 */}
          <div className="bg-[#141416] rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]" style={{ animationDelay: "0.1s" }}>
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
              <img src="/team/abdullah.jpeg" alt="Abdullah - Director" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Link href="https://www.linkedin.com/in/abdullahokz/" target="_blank" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-linkedin text-lg"></i></Link>
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-twitter text-lg"></i></Link>
              </div>
            </div>
            <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">Director</p>
            <h3 className="text-white text-xl font-bold">Abdullah Orakzai</h3>
          </div>
          {/* Team Member 3 */}
          <div className="bg-[#141416] rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]" style={{ animationDelay: "0.2s" }}>
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
              <img src="/team/uzair.jpeg" alt="Muhammad Uzair" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-linkedin text-lg"></i></Link>
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-twitter text-lg"></i></Link>
              </div>
            </div>
            <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">MERN Stack Developer</p>
            <h3 className="text-white text-xl font-bold">Muhammad Uzair</h3>
          </div>
          {/* Team Member 4 */}
          <div className="bg-[#141416] rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]" style={{ animationDelay: "0.3s" }}>
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
              <img src="/team/social_media_manager.jpeg" alt="Ihtashal Ul Haq" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-linkedin text-lg"></i></Link>
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-twitter text-lg"></i></Link>
              </div>
            </div>
            <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">Social Media Manager</p>
            <h3 className="text-white text-xl font-bold">Ihtashal Ul Haq</h3>
          </div>
          {/* Team Member 5 */}
          <div className="bg-[#141416] rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]" style={{ animationDelay: "0.4s" }}>
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
              <img src="/team/abid.jpg" alt="Abid Rehman" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-linkedin text-lg"></i></Link>
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-twitter text-lg"></i></Link>
              </div>
            </div>
            <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">Mobile Apps Developer</p>
            <h3 className="text-white text-xl font-bold">Abid Rehman</h3>
          </div>
          {/* Team Member 6 */}
          <div className="bg-[#141416] rounded-2xl p-6 lg:p-8 text-center group reveal transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(255,87,34,0.1)]" style={{ animationDelay: "0.5s" }}>
            <div className="relative w-32 h-32 lg:w-40 lg:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-transparent group-hover:border-[#ff5722] transition-colors duration-300">
              <img src="/team/hamad.jpeg" alt="Muhammad Hamad - Agentic AI Engineer" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-full bg-black/70 py-3 flex justify-center gap-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-linkedin text-lg"></i></Link>
                <Link href="#" className="text-white hover:text-[#ff5722] transition-colors"><i className="fab fa-twitter text-lg"></i></Link>
              </div>
            </div>
            <p className="text-[#ff5722] text-xs font-bold uppercase tracking-wider mb-2">Agentic AI Engineer</p>
            <h3 className="text-white text-xl font-bold">Muhammad Hamad</h3>
          </div>
        </div>
      </div>
    </section>
  );
}
