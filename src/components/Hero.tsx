import React from 'react';
import { ArrowRight, Terminal, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
  onOpenInitializer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenInitializer }) => {
  return (
    <section id="home" className="relative w-full max-w-[1280px] mx-auto px-4 md:px-8 pt-28 md:pt-36 pb-16 md:pb-24 overflow-hidden">
      {/* Background orange glow blur */}
      <div className="absolute -bottom-20 -right-20 w-[450px] h-[450px] bg-[#FF5F1F] rounded-full blur-[160px] opacity-15 pointer-events-none z-0" />
      <div className="absolute -top-20 -left-20 w-[350px] h-[350px] bg-[#FF5F1F] rounded-full blur-[140px] opacity-10 pointer-events-none z-0" />

      <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12 lg:gap-12">
        {/* Left Column: Huge Kinetic Headline & Content */}
        <div className="flex-1 space-y-8 text-left relative">
          {/* Status Eyebrow */}
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em] font-black text-[#FF5F1F] bg-[#111] px-3 py-1 border border-[#FF5F1F]/30 inline-block">
              Volume 04 — Edition 2026
            </span>
            <div className="h-[1px] w-12 bg-white/20"></div>
            <span className="text-[10px] uppercase tracking-widest text-white/50 font-mono hidden sm:inline">
              REF: KS-994
            </span>
          </div>

          {/* Main Massive Kinetic Headline */}
          <div className="relative">
            <h1 className="text-[52px] sm:text-[80px] lg:text-[100px] leading-[0.82] font-display font-black tracking-tighter uppercase select-none text-white">
              Kinetic<br />
              <span className="text-[#FF5F1F]">Full-Stack</span><br />
              Engine
            </h1>
            <div className="hidden sm:block absolute top-1/2 -right-6 translate-y-[-50%] [writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.5em] font-bold text-[#FF5F1F] opacity-80">
              Future Forward Systems
            </div>
          </div>

          {/* Bio paragraph */}
          <p className="text-base sm:text-lg text-white/60 max-w-xl leading-relaxed font-sans font-medium">
            {PERSONAL_INFO.bio}
          </p>

          {/* Key tags / capabilities */}
          <div className="flex flex-wrap gap-2 pt-1">
            {['Full-Stack', 'React / Node.js', 'PHP / WordPress', 'REST APIs', 'Cloud Architecture'].map((tag, i) => (
              <span key={i} className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 bg-[#111] text-white/80 border border-white/10">
                {tag}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={onOpenInitializer}
              className="inline-flex items-center justify-center bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-black uppercase tracking-[0.2em] px-8 py-4 rounded-none transition-all shadow-[0_0_20px_#FF5F1F] cursor-pointer"
            >
              <span>Initialize Project</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </button>

            <button
              onClick={() => onNavigate('work')}
              className="inline-flex items-center justify-center border border-white/20 text-white hover:border-[#FF5F1F] hover:text-[#FF5F1F] font-mono text-xs font-bold uppercase tracking-[0.2em] px-8 py-4 rounded-none transition-all bg-[#0A0A0A] cursor-pointer"
            >
              <span>Explore Work</span>
            </button>
          </div>
        </div>

        {/* Right Column: Avatar Graphic */}
        <div className="flex-1 relative flex justify-center items-center z-10 w-full max-w-md lg:max-w-none">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px]">
            {/* Outer Geometric Frame */}
            <div className="absolute inset-0 border border-white/20 animate-[spin_30s_linear_infinite]" />
            <div className="absolute inset-4 border border-[#FF5F1F]/40 animate-[spin_20s_linear_infinite_reverse]" />

            {/* Avatar Image Container */}
            <div className="absolute inset-6 overflow-hidden bg-[#111] border border-white/20 shadow-[0_0_40px_rgba(255,95,31,0.25)]">
              <img
                src={PERSONAL_INFO.avatarUrl}
                alt="Kazi Sadikuzzaman"
                className="w-full h-full object-cover transition-all duration-700 grayscale hover:grayscale-0 hover:scale-105"
              />
            </div>

            {/* Floating Terminal Snippet */}
            <div className="absolute -bottom-3 -left-3 bg-[#0A0A0A] border border-[#FF5F1F]/50 px-4 py-2.5 shadow-2xl hidden sm:flex items-center gap-3">
              <Terminal className="w-4 h-4 text-[#FF5F1F]" />
              <div className="text-left font-mono text-[10px] uppercase tracking-wider">
                <span className="text-[#FF5F1F]">STATUS:</span> <span className="text-white">DEPLOYMENT READY</span>
              </div>
            </div>

            {/* Floating Metric Badge */}
            <div className="absolute -top-3 -right-3 bg-[#0A0A0A] border border-white/20 px-4 py-2 shadow-2xl hidden sm:flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#FF5F1F]" />
              <span className="font-mono text-[10px] uppercase tracking-wider text-white">7+ YRS ARCHITECTURE</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

