import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const Hero = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const changingTextRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Fade in container
      gsap.fromTo(containerRef.current, 
        { opacity: 0 }, 
        { opacity: 1, duration: 1.5, ease: "power2.out" }
      );

      // Main Text animate up
      gsap.from(".hero-elem", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        delay: 0.5
      });

      // Text changing animation loop
      const tl = gsap.timeline({ repeat: -1 });
      const texts = ["I'm Vikrambala", "I'm a fresher looking for a UI/UX Designer job"];
      
      texts.forEach((text, i) => {
        tl.to(changingTextRef.current, {
          duration: 0.5,
          opacity: 0,
          y: -10,
          onComplete: () => {
            changingTextRef.current.innerText = text;
          }
        })
        .to(changingTextRef.current, {
          duration: 0.5,
          opacity: 1,
          y: 0,
          ease: "power2.out"
        })
        .to({}, { duration: 3 }); // wait 3 seconds before next change
      });
      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id) => {
    const target = document.querySelector(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-brand-accent/20 rounded-full blur-[100px] -z-10 mix-blend-screen"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px] -z-10 mix-blend-screen"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,transparent_0%,#0f0f11_80%)] -z-10"></div>

      <div className="container mx-auto px-6 md:px-12 text-center z-10 pt-20">
        <div ref={textRef} className="max-w-4xl mx-auto space-y-6">
          <p className="hero-elem text-brand-accent uppercase tracking-[0.2em] text-sm font-semibold">Seeking UI/UX Designer Role</p>
          
          <h1 className="hero-elem text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-4">
            Vikrama <span className="text-gradient">Bala</span>
          </h1>
          
          <div className="hero-elem h-20 md:h-12 flex items-center justify-center mt-6">
            <h2 
              ref={changingTextRef}
              className="text-2xl md:text-3xl font-medium text-gray-300"
            >
              I'm Vikrambala
            </h2>
          </div>

          <div className="hero-elem flex flex-col sm:flex-row items-center justify-center gap-4 mt-12 pt-8">
            <button 
              onClick={() => scrollToSection('#projects')}
              className="px-8 py-4 bg-white text-brand-dark rounded-full font-semibold hover:bg-gray-200 transition-colors w-full sm:w-auto"
            >
              View Projects
            </button>
            <button 
              onClick={() => scrollToSection('#contact')}
              className="px-8 py-4 glass-card text-white rounded-full font-semibold hover:bg-white/10 transition-colors w-full sm:w-auto"
            >
              Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
