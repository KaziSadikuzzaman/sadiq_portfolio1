import React from 'react';
import { Project } from '../types';
import { X, CheckCircle } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onOpenInitializer: (projectTitle: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onOpenInitializer,
}) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0A0A0A] border border-white/20 max-w-3xl w-full my-8 p-6 md:p-10 shadow-2xl relative text-left max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/60 hover:text-white p-2 bg-[#151515] border border-white/10 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Media */}
        <div className="w-full h-56 sm:h-72 border border-white/10 overflow-hidden mb-6 relative bg-[#111]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <span className="bg-[#FF5F1F] text-black text-[10px] font-mono px-3 py-1 font-black uppercase tracking-widest inline-block mb-2">
              {project.category}
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-black uppercase text-white tracking-tight">{project.title}</h2>
          </div>
        </div>

        {/* Metrics Row */}
        {project.metrics && project.metrics.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6 font-mono text-xs uppercase tracking-wider">
            {project.metrics.map((m, idx) => (
              <div key={idx} className="bg-[#111] p-3 border border-white/10">
                <span className="text-white/40 block text-[9px]">{m.label}</span>
                <span className="text-[#FF5F1F] text-base font-bold">{m.value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Overview */}
        <div className="space-y-3 mb-6">
          <h3 className="text-lg font-display font-black uppercase text-white">SYSTEM OVERVIEW</h3>
          <p className="text-sm text-white/70 font-sans leading-relaxed">
            {project.fullDescription}
          </p>
        </div>

        {/* Key Engineering Highlights */}
        {project.highlights && project.highlights.length > 0 && (
          <div className="space-y-3 mb-6">
            <h3 className="text-lg font-display font-black uppercase text-white">TECHNICAL DELIVERABLES & HIGHLIGHTS</h3>
            <div className="space-y-2">
              {project.highlights.map((h, idx) => (
                <div key={idx} className="flex items-start gap-2.5 text-xs text-white/80 bg-[#111] p-3 border border-white/10 font-sans">
                  <CheckCircle className="w-4 h-4 text-[#FF5F1F] shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Architecture Summary */}
        {project.architectureSummary && (
          <div className="bg-[#111] border border-[#FF5F1F]/40 p-4 mb-6 space-y-1">
            <span className="text-[10px] font-mono text-[#FF5F1F] block uppercase font-bold tracking-widest">ARCHITECTURE BLUEPRINT</span>
            <p className="text-xs text-white/70 font-sans leading-relaxed">{project.architectureSummary}</p>
          </div>
        )}

        {/* Tags */}
        <div className="mb-6">
          <span className="text-[10px] font-mono text-white/40 block mb-2 uppercase tracking-widest">TECHNOLOGIES USED:</span>
          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {project.tags.map((tag, idx) => (
              <span key={idx} className="bg-[#151515] text-white px-3 py-1 border border-white/10 font-bold uppercase tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Action CTAs */}
        <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenInitializer(`Custom version of ${project.title}`);
            }}
            className="flex-1 bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-black uppercase tracking-widest py-3.5 transition-all text-center cursor-pointer shadow-[0_0_15px_#FF5F1F]"
          >
            BUILD SIMILAR SOLUTION
          </button>

          <a
            href={PERSONAL_INFO.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-white/20 text-white hover:bg-white/10 font-mono text-xs font-bold uppercase tracking-widest py-3.5 transition-all text-center"
          >
            WHATSAPP DISPATCH
          </a>
        </div>
      </div>
    </div>
  );
};
