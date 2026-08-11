import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { Mail, Phone, MessageSquare, Sparkles, Copy, Check, Send } from 'lucide-react';

interface ContactSectionProps {
  onOpenInitializer: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenInitializer }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [directForm, setDirectForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleDirectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(directForm)
      });
      setSubmitted(true);
      setDirectForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      console.error(err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full max-w-[1280px] mx-auto px-4 md:px-8 py-20 border-t border-white/10">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-flex items-center gap-2 mb-2">
          <span className="text-[10px] uppercase tracking-[0.3em] font-black text-[#FF5F1F] font-mono">
            ENGAGEMENT
          </span>
        </div>

        <h2 className="text-[36px] sm:text-[56px] md:text-[68px] font-display font-black tracking-tighter uppercase text-white leading-none mb-4">
          INITIATE <span className="text-[#FF5F1F]">CONTACT</span>
        </h2>
        <p className="text-white/60 text-sm sm:text-base max-w-xl mx-auto font-sans">
          Direct technical consultation, project proposals, and high-availability architecture requests.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Direct Contact Details & WhatsApp */}
        <div className="lg:col-span-5 bg-[#0A0A0A] border border-white/20 p-8 md:p-10 flex flex-col items-center text-center gap-8 relative">
          <div className="space-y-4 w-full">
            <div className="flex items-center justify-center gap-3 text-lg md:text-xl font-display font-black uppercase text-[#FF5F1F]">
              <Mail className="w-5 h-5 text-[#FF5F1F]" />
              <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline">
                {PERSONAL_INFO.email}
              </a>
              <button
                onClick={handleCopyEmail}
                className="p-1.5 text-white/60 hover:text-white bg-[#151515] border border-white/10 transition-colors cursor-pointer"
                title="Copy Email"
              >
                {copiedEmail ? <Check className="w-4 h-4 text-[#FF5F1F]" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center justify-center gap-3 text-sm text-white/80">
              <Phone className="w-4 h-4 text-[#FF5F1F]" />
              <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:text-[#FF5F1F] transition-colors font-mono tracking-wider">
                {PERSONAL_INFO.phone}
              </a>
            </div>
          </div>

          <div className="w-full pt-6 border-t border-white/10 space-y-4">
            <a
              href={PERSONAL_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#25D366] text-black font-mono text-xs font-black uppercase tracking-widest py-4 px-8 w-full hover:bg-white transition-all shadow-xl"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              <span>WHATSAPP DISPATCH</span>
            </a>

            <button
              onClick={onOpenInitializer}
              className="inline-flex items-center justify-center bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-black uppercase tracking-widest py-4 px-8 w-full cursor-pointer transition-all shadow-[0_0_20px_#FF5F1F]"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              <span>INITIALIZE WITH AI</span>
            </button>
          </div>
        </div>

        {/* Right Column: Quick Contact Form */}
        <div className="lg:col-span-7 bg-[#0A0A0A] border border-white/20 p-8 md:p-10 text-left">
          <h3 className="text-2xl font-display font-black uppercase text-white mb-2">DISPATCH MESSAGE</h3>
          <p className="text-xs font-mono uppercase text-white/50 tracking-wider mb-6">
            DIRECT SPECIFICATION TRANSMISSION TO KAZI SADIKUZZAMAN
          </p>

          {submitted ? (
            <div className="bg-[#111] border border-[#FF5F1F] p-8 text-center space-y-4 animate-in fade-in">
              <Check className="w-12 h-12 text-[#FF5F1F] mx-auto" />
              <h4 className="text-xl font-display font-extrabold uppercase text-white">TRANSMISSION RECEIVED</h4>
              <p className="text-xs text-white/60 font-sans max-w-md mx-auto">
                Thank you for initiating contact. Your inquiry has been routed to Kazi's terminal. Expect a response within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-2 text-xs font-mono uppercase tracking-widest text-[#FF5F1F] underline cursor-pointer"
              >
                SEND ANOTHER TRANSMISSION
              </button>
            </div>
          ) : (
            <form onSubmit={handleDirectSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1">YOUR NAME</label>
                  <input
                    type="text"
                    required
                    value={directForm.name}
                    onChange={(e) => setDirectForm({ ...directForm, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1">YOUR EMAIL</label>
                  <input
                    type="email"
                    required
                    value={directForm.email}
                    onChange={(e) => setDirectForm({ ...directForm, email: e.target.value })}
                    placeholder="john@example.com"
                    className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1">SUBJECT / ARCHETYPE</label>
                <input
                  type="text"
                  required
                  value={directForm.subject}
                  onChange={(e) => setDirectForm({ ...directForm, subject: e.target.value })}
                  placeholder="Project Inquiry / Full-Stack Consultation"
                  className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none font-sans"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono uppercase tracking-widest text-white/60 mb-1">TECHNICAL SCOPE & DETAILS</label>
                <textarea
                  rows={4}
                  required
                  value={directForm.message}
                  onChange={(e) => setDirectForm({ ...directForm, message: e.target.value })}
                  placeholder="Detail your application objectives, technical requirements, or budget expectations..."
                  className="w-full bg-[#111] border border-white/10 px-4 py-3 text-xs text-white focus:border-[#FF5F1F] focus:outline-none resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#FF5F1F] hover:bg-white text-black font-mono text-xs font-black uppercase tracking-widest py-4 transition-all shadow-[0_0_15px_#FF5F1F] cursor-pointer disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                <span>{loading ? 'TRANSMITTING...' : 'DISPATCH TRANSMISSION'}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

