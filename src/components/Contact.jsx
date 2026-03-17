import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import { FaBehance } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.contact-elem', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power2.out',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={containerRef} className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 contact-elem">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get in <span className="text-gradient">Touch</span></h2>
            <div className="w-20 h-1 bg-brand-accent mx-auto rounded-full mb-6"></div>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">Looking for a UI/UX Designer role. Feel free to reach out if you have a role for me or just want to connect.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            
            {/* Contact Info */}
            <div className="lg:col-span-2 space-y-8 contact-elem">
              <div className="glass-card p-8 rounded-3xl">
                <h3 className="text-2xl font-bold mb-8 text-white">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent shrink-0">
                      <Phone size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 font-medium mb-1">Phone</h4>
                      <p className="text-white text-lg">+91 8838867852</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent shrink-0">
                      <Mail size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 font-medium mb-1">Email</h4>
                      <a href="mailto:vikramabalabeit@gmail.com" className="text-white text-lg hover:text-brand-accent transition-colors">
                        vikramabalabeit@gmail.com
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent shrink-0">
                      <MapPin size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm text-gray-400 font-medium mb-1">Location</h4>
                      <p className="text-white text-lg">Chennai, India</p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8 border-t border-white/10">
                  <h4 className="text-sm text-gray-400 font-medium mb-4">Connect with me</h4>
                  <div className="flex gap-4">
                    <a href="https://www.linkedin.com/in/vikrama-bala-6509b3301" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-brand-accent flex items-center justify-center text-white transition-all hover:-translate-y-1">
                      <Linkedin size={20} />
                    </a>
                    <a href="https://www.behance.net/vikramabala" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 hover:bg-brand-accent flex items-center justify-center text-white transition-all hover:-translate-y-1">
                      <FaBehance size={22} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3 contact-elem">
              <div className="glass-card p-8 md:p-12 rounded-3xl h-full">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                      <input 
                        type="text" 
                        id="name" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                      <input 
                        type="email" 
                        id="email" 
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                    <input 
                      type="text" 
                      id="subject" 
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors"
                      placeholder="Job Opportunity"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                    <textarea 
                      id="message" 
                      rows={5}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-accent transition-colors resize-none"
                      placeholder="Hi Vikram, I have a role for you..."
                    ></textarea>
                  </div>

                  <button type="submit" className="w-full py-4 bg-brand-accent hover:bg-brand-accentDark text-white font-semibold rounded-xl transition-colors flex justify-center items-center gap-2">
                    Send Message
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
