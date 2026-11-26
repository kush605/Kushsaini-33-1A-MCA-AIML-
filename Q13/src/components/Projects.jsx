import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Projects() {
  const [selectedTabKey, setSelectedTabKey] = useState('overview');
  const activeTab =
    portfolioData.overviewTabs.find((tab) => tab.key === selectedTabKey) ||
    portfolioData.overviewTabs[0];

  const handleCardSelect = (tabKey) => {
    setSelectedTabKey(tabKey);
    const overviewEl = document.getElementById('profile-overview');
    if (overviewEl) {
      overviewEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="work" className="py-16 sm:py-24 border-t border-[#1C1B19]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1B19] tracking-tight">
              Selected work, 2025–2026
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#5C5952]">
              Click any taped card below to inspect the detailed breakdown.
            </p>
          </div>
          <p className="font-mono text-xs text-[#5C5952]">
            {portfolioData.personalInfo.microCaption}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5 mb-24">
          {portfolioData.workCards.map((card, index) => {
            const isSelected = selectedTabKey === card.tabKey;
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -6, rotate: 0 }}
                onClick={() => handleCardSelect(card.tabKey)}
                className={`group relative cursor-pointer rounded-sm p-4 pt-6 shadow-note transition-all ${
                  card.bg
                } ${card.rotate} ${
                  isSelected ? 'ring-2 ring-[#1C1B19] ring-offset-2 ring-offset-[#EAE7DF]' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="tape-strip absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 rotate-[-2deg] rounded-[1px]"
                />

                <div className="h-36 rounded-[2px] bg-[#FAF9F6] border border-[#1C1B19]/10 p-4 flex flex-col justify-between overflow-hidden relative">
                  <div className="flex items-center justify-between">
                    <span className={`font-mono text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${card.bg} ${card.accentText}`}>
                      {card.badge}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#1C1B19]/40" />
                  </div>

                  <div>
                    <p className="font-serif text-2xl text-[#1C1B19] leading-none">
                      {card.previewHeader}
                    </p>
                    <p className="mt-1.5 font-mono text-[10px] text-[#5C5952]">
                      {card.previewSub}
                    </p>
                  </div>
                </div>

                <div className="mt-4">
                  <p className="font-mono text-[11px] text-[#1C1B19]/70">{card.meta}</p>
                  <h3 className="mt-1 text-lg font-bold text-[#1C1B19]">{card.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#1C1B19]/80 min-h-[3rem]">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-4 flex justify-end">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1B19] group-hover:translate-x-0.5 transition-transform">
                    open <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div id="profile-overview" className="scroll-mt-24">
          <p className="font-serif text-xl sm:text-2xl text-[#1C1B19]/80 mb-1">
            {activeTab.eyebrow}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <h3 className="text-2xl sm:text-4xl font-bold text-[#1C1B19] tracking-tight max-w-3xl">
                {activeTab.headline}
              </h3>
              <p className="mt-2 text-sm text-[#5C5952] max-w-2xl">
                {activeTab.subheadline}
              </p>

              <div className="mt-7 rounded-3xl bg-gradient-to-br from-[#E6DDF7] via-[#EFEBF9] to-[#E2EAF5] border border-[#1C1B19]/10 p-6 sm:p-10 shadow-note">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-6 relative space-y-4">
                    <div className="rounded-2xl bg-[#191B24] text-white p-5 shadow-xl border border-white/10 lg:w-11/12">
                      <div className="flex items-center justify-between text-[11px] text-white/60 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-mono">
                          <Layers className="w-3.5 h-3.5 text-[#D5BAFF]" />
                          {activeTab.mockupTitle}
                        </span>
                        <span className="flex gap-1">
                          <span className="w-2 h-2 rounded-full bg-white/30" />
                          <span className="w-2 h-2 rounded-full bg-white/30" />
                        </span>
                      </div>
                      <p className="text-xs text-white/60">{activeTab.mockupCards[0].label}</p>
                      <p className="text-base font-semibold mt-0.5 text-white">
                        {activeTab.mockupCards[0].value}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {activeTab.mockupCards[0].tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 text-[#D5BAFF]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-2xl bg-[#222533] text-white p-5 shadow-xl border border-white/10 lg:ml-auto lg:w-11/12">
                      <p className="text-xs text-white/60">{activeTab.mockupCards[1].label}</p>
                      <p className="text-base font-semibold mt-0.5 text-white">
                        {activeTab.mockupCards[1].value}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {activeTab.mockupCards[1].tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#BEEFD0]/15 text-[#BEEFD0]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 space-y-6">
                    <div>
                      <p className="font-mono text-[11px] font-semibold tracking-wide text-[#7C5CE6] uppercase">
                        {activeTab.step1Label}
                      </p>
                      <h4 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#6A48D7] leading-tight">
                        {activeTab.step1Title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#1C1B19]/80">
                        {activeTab.step1Body}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#1C1B19]/10">
                      <p className="font-mono text-[11px] font-semibold tracking-wide text-[#7C5CE6] uppercase">
                        {activeTab.step2Label}
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-[#1C1B19]/80">
                        {activeTab.step2Body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-[#FAF9F6]/95 border border-[#1C1B19]/10 p-1.5 shadow-pill">
              {portfolioData.overviewTabs.map((tab) => {
                const isActive = tab.key === selectedTabKey;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setSelectedTabKey(tab.key)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#1C1B19] text-white'
                        : 'text-[#5C5952] hover:text-[#1C1B19] hover:bg-[#EAE7DF]/70'
                    }`}
                  >
                    {tab.pillLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
