import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onOpenInitializer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate, onOpenInitializer }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Tech Stack' },
    { id: 'work', label: 'Projects' },
    { id: 'services', label: 'Services' },
    { id: 'blog', label: 'Insights' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleItemClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 shadow-2xl py-3'
          : 'bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleItemClick('home')}>
          <div className="w-9 h-9 rounded-full bg-[#111] border border-[#FF5F1F]/40 flex items-center justify-center overflow-hidden shadow-[0_0_12px_rgba(255,95,31,0.4)]">
            <img
              src={PERSONAL_INFO.avatarUrl}
              alt="Kazi Sadikuzzaman"
              className="w-full h-full object-cover"
            />
          </div>
          <a href="#home" className="font-display font-extrabold text-2xl text-white tracking-tighter uppercase hover:text-[#FF5F1F] transition-colors flex items-center gap-1.5">
            KAZI<span className="text-[#FF5F1F]">.</span>
          </a>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item.id)}
              className={`text-[10px] uppercase tracking-[0.3em] font-bold transition-all py-1 relative cursor-pointer ${
                activeSection === item.id
                  ? 'text-white border-b-2 border-[#FF5F1F]'
                  : 'text-white/40 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-4">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-mono text-[#FF5F1F]">
            <span className="w-2 h-2 rounded-full bg-[#FF5F1F] shadow-[0_0_10px_#FF5F1F] animate-pulse"></span>
            <span>VOL. 04</span>
          </div>
          <button
            onClick={onOpenInitializer}
            className="inline-flex items-center gap-2 bg-[#FF5F1F] hover:bg-white hover:text-black text-black text-[11px] font-mono font-bold uppercase tracking-wider px-4 py-2 rounded-none transition-all shadow-[0_0_15px_#FF5F1F] cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initialize Project</span>
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={onOpenInitializer}
            className="inline-flex items-center gap-1 bg-[#FF5F1F] text-black text-xs font-mono font-bold px-3 py-1.5 uppercase"
          >
            <Sparkles className="w-3 h-3" />
            <span>Hire</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-white hover:text-[#FF5F1F] focus:outline-none"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-white/10 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-3 font-bold text-xs uppercase tracking-[0.25em] text-white/60">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleItemClick(item.id)}
                className={`text-left py-2 px-3 transition-colors ${
                  activeSection === item.id
                    ? 'bg-[#151515] text-[#FF5F1F] border-l-2 border-[#FF5F1F]'
                    : 'hover:bg-[#151515] hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="pt-2 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenInitializer();
              }}
              className="w-full flex items-center justify-center gap-2 bg-[#FF5F1F] text-black text-xs font-mono font-bold py-3 uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>Initialize Project</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

