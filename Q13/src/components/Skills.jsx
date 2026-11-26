import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 border-t border-[#1C1B19]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs text-[#5C5952] uppercase tracking-wider">
              03 · Technical Skills
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl text-[#1C1B19] tracking-tight">
              Tools, Stack &amp; Capabilities
            </h2>
          </div>
          <p className="font-mono text-xs text-[#5C5952]">
            7 core skill domains
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {portfolioData.skills.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              className={`rounded-xl p-5 border border-[#1C1B19]/10 shadow-sm hover:shadow-note transition-all ${group.tint}`}
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1C1B19]/80 mb-3">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#1C1B19]/10 text-xs font-medium text-[#1C1B19]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
