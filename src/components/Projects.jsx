import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "NeoFactro",
    type: "AI Manufacturing Platform",
    desc: "End-to-end UI/UX design for a smart factory platform integrating production, quality, logistics, and analytics dashboards.",
    link: "https://www.behance.net/vikramabala"
  },
  {
    title: "GrowMore",
    type: "Digital Payment App",
    desc: "A mobile payment application with onboarding, payments, transaction history, and secure user flows.",
    link: "https://www.behance.net/vikramabala"
  }
];

const Projects = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 75%',
        },
        scale: 0.95,
        opacity: 0,
        y: 50,
        duration: 0.8,
        stagger: 0.2,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={containerRef} className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/10 rounded-full blur-[120px] -z-10 mix-blend-screen pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected <span className="text-gradient">Projects</span></h2>
          <div className="w-20 h-1 bg-brand-accent rounded-full mb-6"></div>
          <p className="text-gray-400 max-w-2xl text-lg">Hover over the projects to see more details. Check out my Behance for full case studies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <div key={idx} className="project-card group relative rounded-3xl overflow-hidden glass-card cursor-pointer border border-white/5">
              
              {/* Dummy Image Placeholder for aesthetic */}
              <div className="h-64 sm:h-80 w-full bg-[#15151a] relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b0e] to-transparent opacity-80 z-10 transition-opacity duration-500 group-hover:opacity-40"></div>
                <div className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105" style={{
                  backgroundImage: idx === 0 ? 'linear-gradient(45deg, #111 25%, #222 25%, #222 50%, #111 50%, #111 75%, #222 75%, #222 100%)' : 'radial-gradient(circle, #222 10%, #111 90%)',
                  backgroundSize: idx === 0 ? '20px 20px' : 'auto'
                }}></div>
                {/* Decorative text for placeholder */}
                <span className="absolute z-10 text-white/10 font-black text-6xl tracking-tighter uppercase">{project.title}</span>
              </div>

              <div className="p-8 absolute bottom-0 left-0 w-full z-20 transition-transform duration-300 translate-y-4 group-hover:translate-y-0">
                <p className="text-brand-accent text-sm font-semibold mb-2 uppercase tracking-wider">{project.type}</p>
                <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                <p className="text-gray-300 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {project.desc}
                </p>
                
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-white bg-white/10 hover:bg-brand-accent rounded-full px-5 py-2.5 transition-colors backdrop-blur-md border border-white/10"
                >
                  View Case Study
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <a href="https://www.behance.net/vikramabala" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-lg">
            See all projects on Behance 
            <span className="text-brand-accent text-xl">→</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
