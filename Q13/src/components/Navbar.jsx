import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Navbar({ activeSection, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="no-print sticky top-0 z-50 w-full backdrop-blur-md bg-[#EAE7DF]/80 border-b border-[#1C1B19]/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="font-serif text-xl sm:text-2xl tracking-tight text-[#1C1B19] hover:opacity-75 transition-opacity"
        >
          {portfolioData.personalInfo.name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 rounded-full bg-[#FAF9F6]/90 border border-[#1C1B19]/10 px-1.5 py-1 shadow-pill"
        >
          {portfolioData.navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1 ${
                  isActive
                    ? 'text-white'
                    : 'text-[#1C1B19]/80 hover:text-[#1C1B19] hover:bg-[#EAE7DF]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1B19] z-0"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {item.hasCaret && <ChevronDown className="relative z-10 w-3 h-3 opacity-70" />}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenResume}
            className="ml-0.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#1C1B19] hover:bg-[#FCE073] transition-colors flex items-center gap-1"
          >
            <span>Resume</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF9F6] border border-[#1C1B19]/10 shadow-sm text-[#1C1B19]"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden bg-[#FAF9F6] border-b border-[#1C1B19]/10"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {portfolioData.navLinks.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1C1B19] text-white'
                        : 'text-[#1C1B19] hover:bg-[#EAE7DF]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-1 w-full px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#FCE073] text-[#1C1B19] flex items-center justify-between"
              >
                <span>View &amp; Download Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
