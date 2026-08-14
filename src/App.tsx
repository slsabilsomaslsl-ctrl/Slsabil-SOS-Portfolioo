import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServiceDemosSection } from './components/ServiceDemosSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { IraqiAIChatbot } from './components/IraqiAIChatbot';
import { AdminDashboard } from './components/AdminDashboard';
import { INITIAL_PROJECTS } from './data/initialProjects';
import { ProjectItem } from './types';
import { MessageSquare, Sparkles, Bot } from 'lucide-react';

export default function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    const saved = localStorage.getItem('slsabilsos_projects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_PROJECTS;
      }
    }
    return INITIAL_PROJECTS;
  });
  const [activeSection, setActiveSection] = useState('hero');
  const [prefilledService, setPrefilledService] = useState('');
  const [activeDemoTab, setActiveDemoTab] = useState('tts');

  // Save projects to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem('slsabilsos_projects', JSON.stringify(projects));
  }, [projects]);

  // Track active scroll section
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'services', 'projects', 'demos', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectServiceForDemo = (demoType: string) => {
    setActiveDemoTab(demoType);
    const demosEl = document.getElementById('demos');
    if (demosEl) {
      demosEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectServiceForInquiry = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0d12] text-slate-100 flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Header */}
      <Header
        onOpenChat={() => setIsChatOpen(true)}
        onOpenDashboard={() => setIsDashboardOpen(!isDashboardOpen)}
        activeSection={activeSection}
        isDashboardOpen={isDashboardOpen}
      />

      {/* Main Content */}
      <main className="flex-grow">
        <HeroSection onOpenChat={() => setIsChatOpen(true)} />

        <ServicesSection
          onSelectServiceForDemo={handleSelectServiceForDemo}
          onSelectServiceForInquiry={handleSelectServiceForInquiry}
        />

        <ProjectsSection
          projects={projects}
          onOpenAddProject={() => setIsDashboardOpen(true)}
        />

        <ServiceDemosSection initialTab={activeDemoTab} />

        <ContactSection prefilledService={prefilledService} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Iraqi AI Chatbot Launcher Button */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-3">
        <button
          onClick={() => setIsChatOpen(true)}
          className="group relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs shadow-2xl shadow-blue-600/50 hover:scale-105 active:scale-95 transition-all"
        >
          {/* Animated Ping Badge */}
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-blue-400 border-2 border-slate-900"></span>
          </span>

          <span className="text-xl animate-bounce">🤓</span>
          <div className="text-right">
            <div className="text-[10px] text-blue-200 uppercase font-mono">مساعد سلسبيل</div>
            <div className="text-xs font-black">احجي وياي بالعراقي 💬</div>
          </div>
        </button>
      </div>

      {/* Iraqi AI Chatbot Modal/Drawer */}
      <IraqiAIChatbot
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
      />

      {/* Admin Dashboard */}
      <AdminDashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        projects={projects}
        onUpdateProjects={(updated) => setProjects(updated)}
      />

    </div>
  );
}
