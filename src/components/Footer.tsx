import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-16 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-8 bg-[#050505] border-t border-white/10 max-w-[1280px] mx-auto text-left">
      <div className="font-display font-black text-2xl text-white tracking-tighter uppercase flex items-center gap-1">
        KAZI SADIKUZZAMAN<span className="text-[#FF5F1F]">.</span>
      </div>

      <nav className="flex flex-wrap justify-center gap-6 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-white/50">
        <a href="#home" className="hover:text-[#FF5F1F] transition-colors">Home</a>
        <a href="#about" className="hover:text-[#FF5F1F] transition-colors">Tech Stack</a>
        <a href="#work" className="hover:text-[#FF5F1F] transition-colors">Projects</a>
        <a href="#services" className="hover:text-[#FF5F1F] transition-colors">Services</a>
        <a href="#blog" className="hover:text-[#FF5F1F] transition-colors">Insights</a>
        <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF5F1F] transition-colors">GitHub</a>
        <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#FF5F1F] transition-colors">LinkedIn</a>
      </nav>

      <div className="text-[10px] font-mono uppercase tracking-widest text-white/40 text-center md:text-right">
        © 2026 KAZI SADIKUZZAMAN. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
};

