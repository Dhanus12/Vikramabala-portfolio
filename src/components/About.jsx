import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const experiences = [
    "User Research",
    "Wireframing",
    "Prototyping",
    "Design Systems",
    "Usability Testing",
    "Information Architecture"
  ];

  return (
    <section id="about" ref={containerRef} className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-16 items-center">
          
          <div className="w-full md:w-1/2 space-y-8">
            <div className="about-reveal">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
              <div className="w-20 h-1 bg-brand-accent rounded-full mb-8"></div>
            </div>
            
            <p className="about-reveal text-gray-300 text-lg leading-relaxed">
              I am a UI/UX Designer with an Information Technology engineering background and formal UI/UX training. I focus on creating intuitive, user-centered digital experiences through research, wireframing, and prototyping.
            </p>
            <p className="about-reveal text-gray-300 text-lg leading-relaxed">
              I enjoy solving complex problems and transforming them into simple, engaging, and modern designs. My passion lies in understanding user behavior and translating that into seamless interactive applications.
            </p>
          </div>

          <div className="w-full md:w-1/2 about-reveal">
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand-accent/20 blur-3xl rounded-full"></div>
              <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
                Core Expertise
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {experiences.map((exp, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-brand-accent">
                      ✓
                    </div>
                    <span className="text-gray-300 font-medium">{exp}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
};

export default About;
