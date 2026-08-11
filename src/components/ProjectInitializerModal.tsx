import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check, Send, Bot, PhoneCall } from 'lucide-react';
import { ConsultantResponse } from '../types';
import { PERSONAL_INFO } from '../data/portfolioData';

interface ProjectInitializerModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledService?: string;
}

export const ProjectInitializerModal: React.FC<ProjectInitializerModalProps> = ({
  isOpen,
  onClose,
  prefilledService,
}) => {
  const [formData, setFormData] = useState({
    projectType: prefilledService || 'Full-Stack Web App',
    budget: '$1,000 - $3,000',
    timeline: '2-4 weeks',
    description: '',
    email: '',
  });

  const [loading, setLoading] = useState(false);
  const [consultantResult, setConsultantResult] = useState<ConsultantResponse | null>(null);

  useEffect(() => {
    if (prefilledService) {
      setFormData((prev) => ({ ...prev, projectType: prefilledService }));
    }
  }, [prefilledService]);

  if (!isOpen) return null;

  const handleGenerateScope = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/consultant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      setConsultantResult(data);
    } catch (error) {
      console.error('API Error:', error);
      setConsultantResult({
        recommendation: `Thank you for sharing your project details for ${formData.projectType}! Kazi Sadikuzzaman will review your specifications and engineer a scalable solution tailored for performance.`,
        techStack: ['React / TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL / REST API'],
        estimatedTimeline: formData.timeline,
        keyConsiderations: [
          'High performance & lighthouse audit >95',
          'Responsive design for mobile & desktop',
          'Clean modular architecture & API contracts',
          'Secure data transmission and storage'
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const getWhatsAppMessageUrl = () => {
    const text = encodeURIComponent(
      `Hi Kazi Sadikuzzaman! I initialized a project proposal:\n- Type: ${formData.projectType}\n- Budget: ${formData.budget}\n- Timeline: ${formData.timeline}\n- Note: ${formData.description}\n- Contact: ${formData.email}`
    );
    return `https://wa.me/8801906812017?text=${text}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-[#0A0A0A] border border-white/20 max-w-2xl w-full my-8 p-6 md:p-10 shadow-2xl relative text-left">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-white/60 hover:text-white p-2 bg-[#151515] border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-[#FF5F1F] text-black">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl md:text-2xl font-display font-black uppercase text-white tracking-tight">
              INITIALIZE PROJECT SCOPE
            </h2>
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#FF5F1F]">
              AI TECHNICAL ADVISOR FOR KAZI SADIKUZZAMAN
            </p>
          </div>
        </div>

        {!consultantResult ? (
          /* Input Form Step */
          <form onSubmit={handleGenerateScope} className="space-y-4 pt-2">
            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">PROJECT TYPE</label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
              >
                <option value="Full-Stack Web App">Full-Stack Web Application (React + Node.js)</option>
                <option value="Mobile App">Mobile Application (React Native)</option>
                <option value="Backend Architecture">Custom REST/GraphQL API & Database</option>
                <option value="Headless WordPress">Headless WordPress / Custom E-Commerce</option>
                <option value="UI/UX & Frontend">Frontend Optimization & Tailwind Design</option>
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">TARGET BUDGET</label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
                >
                  <option value="$500 - $1,000">$500 - $1,000</option>
                  <option value="$1,000 - $3,000">$1,000 - $3,000</option>
                  <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                  <option value="$5,000+">$5,000+ Enterprise</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">DESIRED TIMELINE</label>
                <select
                  value={formData.timeline}
                  onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                  className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
                >
                  <option value="1-2 weeks">1-2 WEEKS (RAPID MVP)</option>
                  <option value="2-4 weeks">2-4 WEEKS (STANDARD)</option>
                  <option value="1-2 months">1-2 MONTHS (COMPREHENSIVE)</option>
                  <option value="Ongoing">ONGOING RETAINER</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">PROJECT SUMMARY / REQUIREMENTS</label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe your app concept, target users, key features, or integrations required..."
                className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none resize-none font-sans"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1.5">YOUR EMAIL ADDRESS</label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="client@company.com"
                className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-black uppercase tracking-widest py-4 transition-all cursor-pointer disabled:opacity-50 mt-2"
            >
              {loading ? (
                <span>GENERATING BLUEPRINT...</span>
              ) : (
                <>
                  <Bot className="w-4 h-4" />
                  <span>GENERATE AI TECHNICAL PROPOSAL</span>
                </>
              )}
            </button>
          </form>
        ) : (
          /* Result Proposal View */
          <div className="space-y-6 pt-2 animate-in fade-in">
            <div className="bg-[#111] border border-[#FF5F1F] p-6 space-y-3">
              <div className="flex items-center gap-2 text-[#FF5F1F] font-mono text-xs font-bold uppercase tracking-wider">
                <Check className="w-4 h-4" />
                <span>AI TECHNICAL RECOMMENDATION READY</span>
              </div>
              <p className="text-sm text-white/80 font-sans leading-relaxed">
                {consultantResult.recommendation}
              </p>
            </div>

            <div>
              <h4 className="text-[10px] font-mono text-[#FF5F1F] mb-2 uppercase tracking-widest font-bold">RECOMMENDED TECH STACK</h4>
              <div className="flex flex-wrap gap-2">
                {consultantResult.techStack.map((tech, idx) => (
                  <span key={idx} className="bg-[#151515] text-white text-xs font-mono px-3 py-1.5 border border-white/10 font-bold uppercase tracking-wider">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-mono text-[#FF5F1F] mb-2 uppercase tracking-widest font-bold">ARCHITECTURE CONSIDERATIONS</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80 font-sans">
                {consultantResult.keyConsiderations.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-[#111] p-3 border border-white/10">
                    <Check className="w-3.5 h-3.5 text-[#FF5F1F] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              <a
                href={getWhatsAppMessageUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#25D366] text-black font-mono text-xs font-black uppercase tracking-widest py-3.5 hover:bg-white transition-all"
              >
                <PhoneCall className="w-4 h-4" />
                <span>WHATSAPP DISPATCH</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Project Proposal: ${encodeURIComponent(formData.projectType)}&body=${encodeURIComponent(consultantResult.recommendation)}`}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF5F1F] text-black font-mono text-xs font-black uppercase tracking-widest py-3.5 hover:bg-white transition-all"
              >
                <Send className="w-4 h-4" />
                <span>EMAIL PROPOSAL</span>
              </a>
            </div>

            <button
              onClick={() => setConsultantResult(null)}
              className="w-full text-xs font-mono text-white/40 hover:text-white uppercase tracking-widest underline pt-1 cursor-pointer"
            >
              ← EDIT PROJECT PARAMETERS
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

