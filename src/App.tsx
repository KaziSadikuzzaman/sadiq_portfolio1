import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TechStackSection } from './components/TechStackSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectInitializerModal } from './components/ProjectInitializerModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { Project } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [initializerModalOpen, setInitializerModalOpen] = useState<boolean>(false);
  const [prefilledService, setPrefilledService] = useState<string>('');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInitializer = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPrefilledService(serviceTitle);
    } else {
      setPrefilledService('');
    }
    setInitializerModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#051424] text-[#d4e4fa] font-sans flex flex-col selection:bg-[#007cba] selection:text-white">
      {/* Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenInitializer={() => handleOpenInitializer()}
      />

      {/* Main Sections */}
      <main className="flex-grow">
        <Hero
          onNavigate={handleNavigate}
          onOpenInitializer={() => handleOpenInitializer()}
        />

        <ProjectsSection
          onSelectProject={(project) => setSelectedProject(project)}
        />

        <TechStackSection />

        <ServicesSection
          onOpenInitializer={(service) => handleOpenInitializer(service)}
        />

        <BlogSection />

        <ContactSection
          onOpenInitializer={() => handleOpenInitializer()}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ProjectInitializerModal
        isOpen={initializerModalOpen}
        onClose={() => setInitializerModalOpen(false)}
        prefilledService={prefilledService}
      />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onOpenInitializer={(service) => handleOpenInitializer(service)}
      />
    </div>
  );
}
