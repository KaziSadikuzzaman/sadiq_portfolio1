import React, { useState } from 'react';
import { TECH_STACK } from '../data/portfolioData';
import { TechItem } from '../types';
import { Code, Palette, Zap, Server, Database, GitBranch, Layers, Layout, Globe, X } from 'lucide-react';

export const TechStackSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);

  const categories = ['All', 'Frontend', 'Backend', 'CMS', 'Database', 'DevOps'];

  const filteredTech = selectedCategory === 'All'
    ? TECH_STACK
    : TECH_STACK.filter((item) => item.category === selectedCategory);

  const renderTechIcon = (item: TechItem) => {
    if (item.image) {
      return <img src={item.image} alt={item.name} className="w-10 h-10 object-contain grayscale group-hover:grayscale-0 transition-all" />;
    }

    switch (item.iconName) {
      case 'Code': return <Code className="w-10 h-10 text-[#FF5F1F]" />;
      case 'Palette': return <Palette className="w-10 h-10 text-[#FF5F1F]" />;
      case 'Zap': return <Zap className="w-10 h-10 text-[#FF5F1F]" />;
      case 'Server': return <Server className="w-10 h-10 text-[#FF5F1F]" />;
      case 'Database': return <Database className="w-10 h-10 text-[#FF5F1F]" />;
      case 'GitBranch': return <GitBranch className="w-10 h-10 text-[#FF5F1F]" />;
      case 'Layers': return <Layers className="w-10 h-10 text-[#FF5F1F]" />;
      case 'Layout': return <Layout className="w-10 h-10 text-[#FF5F1F]" />;
      default: return <Globe className="w-10 h-10 text-[#FF5F1F]" />;
    }
  };

  return (
    <section id="about" className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-20 border-t border-white/10">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black text-[#FF5F1F] font-mono">
            CAPABILITY MATRIX
          </span>
        </div>

        <h2 className="text-[36px] sm:text-[56px] md:text-[68px] font-display font-black tracking-tighter uppercase text-white leading-none mb-4">
          CORE <span className="text-[#FF5F1F]">TECHNOLOGIES</span>
        </h2>
        <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto font-sans">
          Production-proven mastery over foundational languages, modern frameworks, and cloud tooling.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#FF5F1F] text-black font-black shadow-[0_0_15px_#FF5F1F]'
                : 'bg-[#111] text-white/50 hover:text-white border border-white/10 hover:border-white/30'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Tech Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
        {filteredTech.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveTech(item)}
            className="bg-[#0A0A0A] border border-white/10 hover:border-[#FF5F1F] p-6 flex flex-col items-center justify-between gap-4 cursor-pointer group transition-all duration-300 relative"
          >
            <div className="p-3 bg-[#111] border border-white/10 group-hover:border-[#FF5F1F]/50 transition-colors">
              {renderTechIcon(item)}
            </div>
            
            <span className="font-display text-sm md:text-base font-extrabold uppercase tracking-tight text-white group-hover:text-[#FF5F1F] transition-colors text-center">
              {item.name}
            </span>

            <div className="w-full bg-[#1A1A1A] h-1 overflow-hidden">
              <div
                className="bg-[#FF5F1F] h-full transition-all duration-500 shadow-[0_0_8px_#FF5F1F]"
                style={{ width: `${item.proficiency}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Tech Detail Modal */}
      {activeTech && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-[#0A0A0A] border border-white/20 max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setActiveTech(null)}
              className="absolute top-4 right-4 text-white/60 hover:text-white p-1 bg-[#151515] border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="p-3 bg-[#111] border border-white/20">
                {renderTechIcon(activeTech)}
              </div>
              <div>
                <h3 className="text-xl font-display font-extrabold uppercase text-white">{activeTech.name}</h3>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF5F1F] bg-[#151515] px-2 py-0.5 border border-white/10">
                  {activeTech.category}
                </span>
              </div>
            </div>

            <p className="text-sm text-white/60 leading-relaxed mb-6 font-sans">
              {activeTech.description}
            </p>

            <div className="space-y-3 bg-[#111] p-4 border border-white/10 mb-6 font-mono text-xs uppercase tracking-wider">
              <div className="flex justify-between items-center text-white">
                <span>PROFICIENCY</span>
                <span className="text-[#FF5F1F] font-bold">{activeTech.proficiency}%</span>
              </div>
              <div className="flex justify-between items-center text-white">
                <span>EXPERIENCE</span>
                <span className="text-[#FF5F1F] font-bold">{activeTech.yearsExperience}+ YEARS</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTech(null)}
              className="w-full bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest py-3 transition-colors cursor-pointer"
            >
              DISMISS
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

