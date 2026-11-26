import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  useEffect(() => {
    const sectionIds = portfolioData.navLinks.map((l) => l.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar
        activeSection={activeSection}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <aside
        aria-label="Section progress"
        className="no-print hidden xl:flex flex-col items-end gap-3 fixed right-6 top-1/2 -translate-y-1/2 z-40"
      >
        {portfolioData.navLinks.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              className="group flex items-center gap-2 text-[11px] font-mono text-[#5C5952] hover:text-[#1C1B19]"
            >
              <span
                className={`transition-opacity ${
                  isActive ? 'opacity-100 font-semibold text-[#1C1B19]' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.label.toLowerCase()}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  isActive
                    ? 'bg-[#1C1B19] scale-125'
                    : 'bg-[#1C1B19]/25 group-hover:bg-[#1C1B19]/60'
                }`}
              />
            </button>
          );
        })}
      </aside>

      <main className="flex-1">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <Projects />
        <About />
        <Experience />
        <Skills />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />
    </div>
  );
}
