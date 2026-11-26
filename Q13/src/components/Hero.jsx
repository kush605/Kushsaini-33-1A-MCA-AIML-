import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const boardRef = useRef(null);
  const { personalInfo, heroStickyNotes } = portfolioData;

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative pt-10 pb-16 sm:pt-14 sm:pb-24 overflow-hidden"
    >
      <div
        ref={boardRef}
        className="max-w-6xl mx-auto px-4 sm:px-8 relative"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25 }}
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-sticker border-2 border-white rotate-[-10deg] absolute left-28 top-6 z-20"
        >
          <svg viewBox="0 0 40 40" className="w-9 h-9 text-[#1C1B19]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M13 24h14l-1.8 9H14.8L13 24Z" />
            <path d="M20 24V14" />
            <path d="M20 17c-4.5 0-7-2.8-7-6 3.8 0 7 2.2 7 6Z" />
            <path d="M20 15c4.5 0 7-2.8 7-6-3.8 0-7 2.2-7 6Z" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.32 }}
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sticker border-2 border-white rotate-12 absolute right-[35%] top-2 z-20"
        >
          <svg viewBox="0 0 40 40" className="w-8 h-8 text-[#1C1B19]" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="20" cy="20" r="12" />
            <path d="M11 14c4 3 14 3 18 0" />
            <path d="M11 26c4-3 14-3 18 0" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-sticker border-2 border-white rotate-[8deg] absolute right-24 top-36 z-20"
        >
          <svg viewBox="0 0 40 40" className="w-7 h-7 text-[#1C1B19]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 31s-9.5-6.1-9.5-13.2A5.3 5.3 0 0 1 20 14.5a5.3 5.3 0 0 1 9.5 3.3C29.5 24.9 20 31 20 31Z" />
          </svg>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.46 }}
          aria-hidden="true"
          className="hidden lg:flex items-center justify-center w-12 h-12 rounded-2xl bg-white shadow-sticker border-2 border-white rotate-[-6deg] absolute left-[43%] bottom-24 z-20"
        >
          <svg viewBox="0 0 40 40" className="w-8 h-8 text-[#1C1B19]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M11 16h14v10a5 5 0 0 1-5 5h-4a5 5 0 0 1-5-5V16Z" />
            <path d="M25 18h2.5a3 3 0 0 1 0 6H25" />
            <path d="M15 11v2M20 10v3" />
          </svg>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-4 items-center pt-4 pb-10">
          <motion.div
            drag
            dragConstraints={boardRef}
            dragElastic={0.12}
            whileHover={{ scale: 1.02, rotate: -1 }}
            whileDrag={{ scale: 1.04, zIndex: 40 }}
            initial={{ opacity: 0, y: 24, rotate: -4 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.45 }}
            className="md:col-span-4 lg:col-span-3 lg:mt-16 bg-[#D5BAFF] rounded-sm p-5 shadow-note cursor-grab active:cursor-grabbing relative z-10"
          >
            <p className="font-mono text-[11px] text-[#1C1B19]/75 mb-3">
              prev. &amp; education
            </p>
            <ul className="space-y-2.5 text-xs">
              {heroStickyNotes.prevAndEducation.map((item) => (
                <li key={item.title}>
                  <p className="font-bold text-[#1C1B19] leading-tight">{item.title}</p>
                  <p className="text-[#1C1B19]/80 text-[11px]">{item.org}</p>
                </li>
              ))}
            </ul>
            <div className="mt-5 pt-3 border-t border-[#1C1B19]/10 flex items-center gap-4 text-[11px] font-semibold text-[#1C1B19]">
              <button
                type="button"
                onClick={() => scrollToSection('about')}
                className="inline-flex items-center gap-1 hover:underline"
              >
                About me <ArrowRight className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-0.5 hover:underline"
              >
                Resume <ArrowUpRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>

          <motion.div
            drag
            dragConstraints={boardRef}
            dragElastic={0.12}
            whileHover={{ scale: 1.02, rotate: 0 }}
            whileDrag={{ scale: 1.04, zIndex: 40 }}
            initial={{ opacity: 0, y: 20, rotate: 1 }}
            animate={{ opacity: 1, y: 0, rotate: 0.8 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="md:col-span-8 lg:col-span-4 bg-[#FCE073] rounded-sm p-6 sm:p-7 shadow-note cursor-grab active:cursor-grabbing relative z-20"
          >
            <p className="font-mono text-xs text-[#1C1B19]/80 mb-3">
              {personalInfo.heroEyebrow}
            </p>

            <div className="flex items-end justify-between gap-3">
              <h1 className="font-serif text-3xl sm:text-4xl leading-[1.08] text-[#1C1B19] tracking-tight">
                {personalInfo.headline}
              </h1>

              <svg
                viewBox="0 0 72 96"
                aria-hidden="true"
                className="w-16 h-24 shrink-0 text-[#1C1B19]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="38" cy="18" r="8" />
                <path d="M32 16c2-3 10-4 13 1" />
                <path d="M28 32c2-4 18-4 20 0l2 22H26l2-22Z" fill="#1C1B19" fillOpacity="0.08" />
                <path d="M31 54l-5 30M45 54l5 30" />
                <path d="M24 36l-9 11h11" />
                <rect x="13" y="42" width="12" height="9" rx="1.5" fill="#FAF9F6" />
              </svg>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {personalInfo.heroTags.map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#1C1B19]/10 text-[#1C1B19]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          <div className="md:col-span-12 lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
            <motion.div
              drag
              dragConstraints={boardRef}
              dragElastic={0.12}
              whileHover={{ scale: 1.02 }}
              whileDrag={{ scale: 1.04, zIndex: 40 }}
              initial={{ opacity: 0, y: 20, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, rotate: -1.2 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="sm:col-span-2 bg-[#FAF9F6] rounded-sm p-4 shadow-note border border-[#1C1B19]/10 cursor-grab active:cursor-grabbing"
            >
              <p className="font-mono text-[11px] text-[#5C5952] mb-2.5">
                {personalInfo.shortTitle}
              </p>
              <div className="space-y-1.5">
                {heroStickyNotes.punchCardLines.map((row, rIdx) => (
                  <div key={rIdx} className="flex flex-wrap gap-1">
                    {row.map((char, cIdx) => (
                      <span
                        key={`${rIdx}-${cIdx}`}
                        className={`w-5 h-6 inline-flex items-center justify-center font-mono text-[11px] font-semibold rounded-[2px] ${
                          char === ' '
                            ? 'bg-transparent'
                            : 'border border-[#1C1B19]/20 bg-white text-[#1C1B19]'
                        }`}
                      >
                        {char}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              drag
              dragConstraints={boardRef}
              dragElastic={0.12}
              whileHover={{ scale: 1.03, rotate: 1 }}
              whileDrag={{ scale: 1.05, zIndex: 40 }}
              initial={{ opacity: 0, y: 24, rotate: 3 }}
              animate={{ opacity: 1, y: 0, rotate: 2.5 }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="bg-white p-3 pb-4 rounded-sm shadow-note border border-[#1C1B19]/10 cursor-grab active:cursor-grabbing"
            >
              <div className="aspect-[4/4.2] w-full rounded-[2px] bg-gradient-to-br from-[#2B303A] via-[#3B4252] to-[#1C1B19] flex flex-col items-center justify-center relative overflow-hidden p-4 text-center">
                <div className="w-16 h-16 rounded-full bg-[#FCE073] text-[#1C1B19] font-serif text-3xl flex items-center justify-center shadow-md mb-2">
                  KS
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-white/75">
                  MCA · AI &amp; ML
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[10px] text-[#BEEFD0]">
                  <Sparkles className="w-3 h-3" /> Mathura, India
                </span>
              </div>
              <div className="mt-2.5 flex items-center justify-between">
                <p className="font-mono text-[11px] text-[#1C1B19] font-medium">
                  {personalInfo.name}
                </p>
                <span className="text-[10px] text-[#5C5952]">2025–2026</span>
              </div>
            </motion.div>

            <motion.div
              drag
              dragConstraints={boardRef}
              dragElastic={0.12}
              whileHover={{ scale: 1.02, rotate: 0.5 }}
              whileDrag={{ scale: 1.04, zIndex: 40 }}
              initial={{ opacity: 0, y: 24, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: -1.5 }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="bg-[#BEEFD0] rounded-sm p-4 shadow-note cursor-grab active:cursor-grabbing sm:mt-6"
            >
              <p className="font-mono text-[11px] text-[#1C1B19]/80 mb-3">
                my core strengths include:
              </p>
              <div className="space-y-1.5">
                {heroStickyNotes.coreStrengths.map((strength) => (
                  <div
                    key={strength}
                    className="px-2.5 py-1 bg-[#1C1B19]/10 rounded-[3px] text-[11px] font-medium text-[#1C1B19]"
                  >
                    {strength}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-2 flex flex-col items-center text-center"
        >
          <button
            type="button"
            onClick={() => scrollToSection('work')}
            className="group relative inline-flex flex-col items-center px-8 py-3 rounded-2xl bg-[#FFFDF7] border-2 border-[#1C1B19]/80 shadow-[0_4px_0_#1C1B19] hover:translate-y-[1px] hover:shadow-[0_3px_0_#1C1B19] active:translate-y-[3px] active:shadow-none transition-all"
          >
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C1B19]">
              See my work
              <ArrowDownRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </span>
            <span className="text-[11px] text-[#5C5952] mt-0.5">
              Elevate Labs, Noida Nerds &amp; more
            </span>
          </button>
          <p className="mt-3 font-mono text-[11px] text-[#5C5952]">
            + drag any sticky note on the board
          </p>
        </motion.div>
      </div>
    </section>
  );
}
