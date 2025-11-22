import React from 'react';
import { ArrowDown } from 'lucide-react';
import { RESUME_DATA } from '../constants';

const Hero: React.FC = () => {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden bg-white dark:bg-slate-950 transition-colors duration-300">
      {/* Abstract background elements */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-sky-50 dark:bg-sky-900/10 rounded-none -z-10 opacity-50 blur-3xl transition-colors duration-300"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-slate-50 dark:bg-slate-900/50 rounded-none -z-10 opacity-50 blur-3xl transition-colors duration-300"></div>

      <div className="container mx-auto px-6 text-center">
        <div className="inline-block px-3 py-1 border border-sky-200 bg-sky-50 text-sky-600 dark:border-sky-800 dark:bg-sky-900/30 dark:text-sky-300 text-xs font-bold tracking-widest uppercase mb-6 transition-colors duration-300">
          Portfolio 2025
        </div>
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-tight text-slate-900 dark:text-white mb-8 transition-colors duration-300">
          Hello, I'm <br />
          <span className="text-sky-500 relative">
            {RESUME_DATA.name.split(' ')[0]}
            <svg className="absolute w-full h-3 -bottom-1 left-0 text-sky-200 dark:text-sky-800 -z-10 transition-colors duration-300" viewBox="0 0 100 10" preserveAspectRatio="none">
              <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
            </svg>
          </span>
        </h1>

        {/* Profile Picture */}
        <div className="mb-10 flex justify-center">
          <div className="relative w-48 h-48 md:w-56 md:h-56 group">
            <div className="absolute inset-0 bg-sky-100 dark:bg-sky-900/40 -rotate-6 rounded-full transition-transform group-hover:rotate-6"></div>
            <div className="absolute inset-0 bg-slate-100 dark:bg-slate-800/60 rotate-6 rounded-full transition-transform group-hover:-rotate-3"></div>
            <img 
              src="https://github.com/SanjayK-2005.png" 
              alt={RESUME_DATA.name}
              className="relative w-full h-full object-cover rounded-full border-4 border-white dark:border-slate-900 shadow-sm bg-white dark:bg-slate-900 z-10 hover:scale-105 transition-transform duration-300"
            />
          </div>
        </div>

        <p className="font-sans text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 font-light leading-relaxed transition-colors duration-300">
          {RESUME_DATA.summary}
        </p>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <a 
            href="#projects" 
            onClick={(e) => handleScroll(e, '#projects')}
            className="group relative px-8 py-4 bg-slate-900 dark:bg-sky-500 text-white font-medium text-sm uppercase tracking-wider hover:bg-sky-600 dark:hover:bg-sky-600 transition-colors duration-300 rounded-none cursor-pointer"
          >
            View Projects
            <span className="absolute inset-0 border border-white/10 group-hover:border-white/0"></span>
          </a>
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="px-8 py-4 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white font-medium text-sm uppercase tracking-wider hover:border-sky-500 hover:text-sky-500 dark:hover:border-sky-400 dark:hover:text-sky-400 transition-colors duration-300 rounded-none bg-white dark:bg-transparent cursor-pointer"
          >
            Contact Me
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-400 dark:text-slate-600">
        <ArrowDown size={24} />
      </div>
    </section>
  );
};

export default Hero;