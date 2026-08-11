import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { Smartphone, Globe, LayoutDashboard, Server, ArrowRight } from 'lucide-react';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const categories: ProjectCategory[] = ['All', 'Full-Stack', 'UI/UX', 'System Design', 'WordPress', 'Mobile'];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory || p.tags.includes(activeCategory));

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'Smartphone': return <Smartphone className="w-5 h-5 text-[#FF5F1F]" />;
      case 'Globe': return <Globe className="w-5 h-5 text-[#FF5F1F]" />;
      case 'LayoutDashboard': return <LayoutDashboard className="w-5 h-5 text-[#FF5F1F]" />;
      default: return <Server className="w-5 h-5 text-[#FF5F1F]" />;
    }
  };

  return (
    <section id="work" className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-20 border-t border-white/10">
      {/* Page Header */}
      <div className="mb-14 max-w-4xl">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black text-[#FF5F1F] font-mono">
            PORTFOLIO INDEX
          </span>
          <div className="h-[1px] w-12 bg-[#FF5F1F]/40"></div>
          <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">
            {filteredProjects.length} DEPLOYED SYSTEMS
          </span>
        </div>

        <h2 className="text-[42px] sm:text-[64px] md:text-[80px] font-display font-black tracking-tighter uppercase text-white leading-[0.88] mb-6">
          SELECTED <span className="text-[#FF5F1F]">ARCHITECTURES</span>
        </h2>
        <p className="text-white/60 text-base md:text-lg leading-relaxed font-sans max-w-2xl">
          High-availability applications, scalable backend infrastructures, and pixel-precise frontends built with precision.
        </p>

        {/* Category Pills */}
        <div className="flex gap-2 flex-wrap pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#FF5F1F] text-black font-black shadow-[0_0_15px_#FF5F1F]'
                  : 'bg-[#111] border border-white/10 text-white/50 hover:text-white hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 auto-rows-[440px]">
        {filteredProjects.map((project, index) => {
          const isWide = project.colSpanDesktop === 12;
          const isMedium = project.colSpanDesktop === 8;
          const projectNum = `00${index + 1}`.slice(-3);

          if (isWide) {
            // Full Width 12-col Card Layout
            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="bg-[#0A0A0A] border border-white/10 hover:border-[#FF5F1F] md:col-span-12 flex flex-col md:flex-row overflow-hidden group transition-all duration-300 cursor-pointer min-h-[400px] relative"
              >
                <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between bg-[#111] z-10 border-r border-white/10">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="font-mono text-xs font-black text-[#FF5F1F] tracking-widest">
                        PROJECT // {projectNum}
                      </span>
                      {renderIcon(project.iconName)}
                    </div>

                    <h3 className="text-3xl font-display font-extrabold uppercase tracking-tight text-white group-hover:text-[#FF5F1F] transition-colors mb-4">
                      {project.title}
                    </h3>
                    
                    <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6 font-sans">
                      {project.shortDescription}
                    </p>

                    <div className="flex gap-2 mb-6 flex-wrap font-mono text-[10px] font-bold uppercase tracking-wider">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="px-3 py-1 bg-[#1A1A1A] border border-white/10 text-white/70">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-2 text-[#FF5F1F] font-mono text-xs font-bold uppercase tracking-widest group-hover:translate-x-1 transition-transform">
                    <span>CASE STUDY ARCHIVE</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="md:w-1/2 h-64 md:h-auto overflow-hidden relative bg-[#000]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />
                </div>
              </article>
            );
          }

          // 8-col or 4-col Cards
          return (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className={`bg-[#0A0A0A] border border-white/10 hover:border-[#FF5F1F] flex flex-col overflow-hidden group transition-all duration-300 relative cursor-pointer ${
                isMedium ? 'md:col-span-8' : 'md:col-span-4'
              }`}
            >
              <div className="h-[55%] w-full overflow-hidden bg-[#000] relative border-b border-white/10">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105 opacity-75 group-hover:opacity-100"
                />
                <div className="absolute top-3 left-3 bg-[#0A0A0A] border border-white/20 px-2.5 py-1 text-[9px] font-mono font-bold uppercase tracking-widest text-[#FF5F1F]">
                  REF // {projectNum}
                </div>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between z-10 bg-[#0A0A0A]">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3 className="text-xl font-display font-extrabold uppercase tracking-tight text-white group-hover:text-[#FF5F1F] transition-colors">
                      {project.title}
                    </h3>
                    {renderIcon(project.iconName)}
                  </div>
                  <p className="text-xs text-white/60 line-clamp-2 leading-relaxed mb-4">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex gap-1.5 flex-wrap font-mono text-[9px] font-bold uppercase tracking-wider">
                    {project.tags.slice(0, 3).map((tag, idx) => (
                      <span key={idx} className="px-2 py-0.5 bg-[#151515] border border-white/10 text-white/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#FF5F1F] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

