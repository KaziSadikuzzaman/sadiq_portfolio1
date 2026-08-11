import React, { useState } from 'react';
import { SERVICES } from '../data/portfolioData';
import { Globe, Server, Layers, CheckCircle2, ArrowRight, Calculator, Sparkles } from 'lucide-react';

interface ServicesSectionProps {
  onOpenInitializer: (prefilledService?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenInitializer }) => {
  const [selectedScope, setSelectedScope] = useState<string>('fullstack');

  const scopeEstimatorData = {
    frontend: { title: "Frontend Web App (React / Tailwind)", estWeeks: "1-2 WEEKS", range: "$500 - $1,200" },
    backend: { title: "Custom API & Database Architecture", estWeeks: "2-3 WEEKS", range: "$800 - $1,800" },
    fullstack: { title: "Full-Stack Web App (React + Node.js)", estWeeks: "2-4 WEEKS", range: "$1,500 - $3,500" },
    wordpress: { title: "Headless WordPress / Custom Theme", estWeeks: "1-3 WEEKS", range: "$600 - $1,500" },
  };

  const renderServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-8 h-8 text-[#FF5F1F]" />;
      case 'Server': return <Server className="w-8 h-8 text-[#FF5F1F]" />;
      case 'Integration': return <Layers className="w-8 h-8 text-[#FF5F1F]" />;
      default: return <Globe className="w-8 h-8 text-[#FF5F1F]" />;
    }
  };

  return (
    <section id="services" className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-20 border-t border-white/10">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black text-[#FF5F1F] font-mono">
            CAPABILITIES
          </span>
        </div>

        <h2 className="text-[36px] sm:text-[56px] md:text-[68px] font-display font-black tracking-tighter uppercase text-white leading-none mb-4">
          ENGINEERING <span className="text-[#FF5F1F]">SERVICES</span>
        </h2>
        <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto font-sans">
          End-to-end technical execution for ambitious applications, guaranteeing performance, scale, and clean architecture.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {SERVICES.map((service, idx) => (
          <div
            key={service.id}
            className="bg-[#0A0A0A] border border-white/10 hover:border-[#FF5F1F] p-8 flex flex-col justify-between transition-all duration-300 group relative"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="p-3 bg-[#111] border border-white/10">
                  {renderServiceIcon(service.iconName)}
                </div>
                <span className="font-mono text-xs font-black text-white/30 tracking-widest">
                  0{idx + 1}
                </span>
              </div>

              <h3 className="text-2xl font-display font-extrabold uppercase text-white mb-4 group-hover:text-[#FF5F1F] transition-colors">
                {service.title}
              </h3>

              <p className="text-white/60 text-sm leading-relaxed mb-6 font-sans">
                {service.description}
              </p>

              <div className="space-y-3 mb-8">
                {service.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-2.5 text-xs font-sans text-white/80">
                    <CheckCircle2 className="w-4 h-4 text-[#FF5F1F] shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <div className="flex justify-between items-center text-xs font-mono mb-4 text-white/50 uppercase tracking-wider">
                <span>ESTIMATED DELIVERY</span>
                <span className="text-[#FF5F1F] font-bold">{service.estimatedDelivery}</span>
              </div>

              <button
                onClick={() => onOpenInitializer(service.title)}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-bold uppercase tracking-widest py-3.5 transition-all cursor-pointer"
              >
                <span>REQUEST SERVICE</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Instant Project Estimator Card */}
      <div className="bg-[#0A0A0A] border border-white/20 p-8 md:p-12 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-xl text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#151515] border border-white/10 text-[#FF5F1F] font-mono text-[10px] uppercase font-bold tracking-widest">
              <Calculator className="w-3.5 h-3.5" />
              <span>INTERACTIVE ESTIMATOR</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-display font-black uppercase text-white tracking-tight leading-tight">
              ESTIMATE YOUR <span className="text-[#FF5F1F]">TIMELINE & SCOPE</span>
            </h3>

            <p className="text-sm text-white/60 font-sans">
              Select a project archetype to preview estimated delivery windows and technical budget expectations.
            </p>

            {/* Scope selectors */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[10px] font-bold uppercase tracking-widest pt-2">
              {[
                { id: 'frontend', label: 'Frontend App' },
                { id: 'backend', label: 'API / Backend' },
                { id: 'fullstack', label: 'Full-Stack' },
                { id: 'wordpress', label: 'Headless WP' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedScope(item.id)}
                  className={`px-3 py-2.5 border transition-all cursor-pointer ${
                    selectedScope === item.id
                      ? 'bg-[#FF5F1F] border-[#FF5F1F] text-black font-black'
                      : 'bg-[#111] border-white/10 text-white/60 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-[#111] border border-[#FF5F1F]/40 p-6 text-left w-full lg:w-80 space-y-4 shadow-2xl">
            <div className="text-[10px] font-mono text-white/50 uppercase tracking-widest">ARCHETYPE SPEC</div>
            <div className="text-sm font-display font-extrabold text-[#FF5F1F] uppercase tracking-tight">
              {scopeEstimatorData[selectedScope as keyof typeof scopeEstimatorData].title}
            </div>

            <div className="grid grid-cols-2 gap-2 font-mono text-xs pt-2 border-t border-white/10 uppercase tracking-wider">
              <div>
                <span className="text-white/40 block text-[9px]">DELIVERY</span>
                <span className="text-white font-bold">{scopeEstimatorData[selectedScope as keyof typeof scopeEstimatorData].estWeeks}</span>
              </div>
              <div>
                <span className="text-white/40 block text-[9px]">BUDGET</span>
                <span className="text-[#FF5F1F] font-bold">{scopeEstimatorData[selectedScope as keyof typeof scopeEstimatorData].range}</span>
              </div>
            </div>

            <button
              onClick={() => onOpenInitializer(scopeEstimatorData[selectedScope as keyof typeof scopeEstimatorData].title)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-black uppercase tracking-widest py-3 transition-all cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>INITIALIZE SCOPE</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

