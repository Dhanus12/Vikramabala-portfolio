import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  SiFigma, 
  SiHtml5, SiTailwindcss, SiBootstrap,
  SiCanva 
} from 'react-icons/si';
import { FaPenNib } from 'react-icons/fa';
import { IoColorPalette } from 'react-icons/io5';
import { DiCss3, DiJavascript1, DiReact } from 'react-icons/di';
import { VscChecklist } from 'react-icons/vsc';
import { TbChalkboard } from 'react-icons/tb';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    title: "UX Skills",
    items: [
      "User Research", "Personas", "User Flows", 
      "Information Architecture", "Wireframing", 
      "Prototyping", "Usability Testing", 
      "Design Thinking", "UX Metrics", "A/B Testing"
    ]
  },
  {
    title: "UI Skills",
    items: [
      "Typography", "Color Theory", "Responsive Design", 
      "Visual Design", "Accessibility", "Interaction Design"
    ]
  },
  {
    title: "Tools",
    items: [
      "Figma", "Balsamiq", "Justinmind", "Protopie", 
      "Miro", "Jira", "Zeplin", "Maze", "Marvel", 
      "Adobe Photoshop", "Adobe Illustrator", "Canva"
    ]
  },
  {
    title: "Frontend Basics",
    items: [
      "HTML", "CSS", "JavaScript", "Bootstrap", "Tailwind CSS"
    ]
  }
];

const tickerSkills = [
  { name: 'Figma', icon: SiFigma, color: '#F24E1E' },
  { name: 'Photoshop', icon: IoColorPalette, color: '#31A8FF' },
  { name: 'Illustrator', icon: FaPenNib, color: '#FF9A00' },
  { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
  { name: 'CSS3', icon: DiCss3, color: '#1572B6' },
  { name: 'JavaScript', icon: DiJavascript1, color: '#F7DF1E' },
  { name: 'React', icon: DiReact, color: '#61DAFB' },
  { name: 'Tailwind', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
  { name: 'Jira', icon: VscChecklist, color: '#0052CC' },
  { name: 'Miro', icon: TbChalkboard, color: '#050038' },
  { name: 'Canva', icon: SiCanva, color: '#00C4CC' },
];

const Skills = () => {
  const containerRef = useRef(null);
  const tickerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cards animation
      gsap.from('.skill-card', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
      });

      // Ticker animation
      if (tickerRef.current) {
        const tl = gsap.timeline({ repeat: -1 });
        tl.to(tickerRef.current, {
          xPercent: -50,
          duration: 20,
          ease: "none",
        });
      }
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="skills" ref={containerRef} className="py-24 bg-[#0a0a0c] overflow-hidden">
      
      {/* Infinite Scrolling Ticker */}
      <div className="w-full mb-20 bg-white/5 border-y border-white/10 py-6 overflow-hidden flex relative">
        {/* Gradients to fade edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-[#0a0a0c] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-[#0a0a0c] to-transparent z-10 pointer-events-none"></div>
        
        <div ref={tickerRef} className="flex whitespace-nowrap gap-12 px-6" style={{ width: 'fit-content' }}>
          {/* Double the array for seamless infinite scroll */}
          {[...tickerSkills, ...tickerSkills].map((skill, idx) => (
            <div key={idx} className="flex items-center gap-3 group">
              <skill.icon size={32} style={{ color: skill.color }} className="opacity-70 group-hover:opacity-100 transition-opacity" />
              <span className="text-xl font-bold text-gray-400 group-hover:text-white transition-colors">{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Core <span className="text-gradient">Skills</span></h2>
          <div className="w-20 h-1 bg-brand-accent mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="skill-card glass-card rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300">
              <h3 className="text-xl text-white font-semibold mb-6 border-b border-white/10 pb-4">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill, sIdx) => (
                  <span 
                    key={sIdx} 
                    className="text-sm bg-white/5 hover:bg-brand-accent/20 border border-white/10 px-3 py-1.5 rounded-full text-gray-300 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
