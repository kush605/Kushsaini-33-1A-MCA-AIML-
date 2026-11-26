import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience" className="py-16 sm:py-24 border-t border-[#1C1B19]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-xs text-[#5C5952] uppercase tracking-wider">
            02 · Professional Experience
          </p>
          <h2 className="mt-1 font-serif text-3xl sm:text-5xl text-[#1C1B19] tracking-tight">
            Where I&apos;ve contributed
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {portfolioData.experience.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="relative rounded-2xl bg-[#FAF9F6] border border-[#1C1B19]/10 p-6 sm:p-7 shadow-note flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-[#1C1B19] ${exp.tagColor}`}
                  >
                    <Briefcase className="w-3.5 h-3.5" />
                    {exp.company}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-[#5C5952]">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#1C1B19] leading-snug">
                  {exp.role}
                </h3>

                <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-[#5C5952]">
                  <MapPin className="w-3.5 h-3.5" />
                  {exp.mode}
                  {exp.location !== exp.mode ? ` · ${exp.location}` : ''}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#1C1B19]/85"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#1C1B19] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
