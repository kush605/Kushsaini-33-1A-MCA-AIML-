import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap, MapPin, Sparkles } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { personalInfo, education, certifications, additionalStrengths } = portfolioData;

  return (
    <section id="about" className="py-16 sm:py-24 border-t border-[#1C1B19]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-xs text-[#5C5952] uppercase tracking-wider">
              01 · About &amp; Background
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl text-[#1C1B19] tracking-tight">
              Professional Summary &amp; Education
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#1C1B19]/10 text-xs font-medium text-[#1C1B19] shadow-sm w-fit">
            <MapPin className="w-3.5 h-3.5 text-[#5C5952]" />
            {personalInfo.location}
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl bg-[#FAF9F6] border border-[#1C1B19]/10 p-6 sm:p-8 shadow-note"
        >
          <p className="font-mono text-xs text-[#5C5952] mb-2">SUMMARY</p>
          <p className="text-base sm:text-lg leading-relaxed text-[#1C1B19]/90">
            {personalInfo.summary}
          </p>

          <div className="mt-6 pt-5 border-t border-[#1C1B19]/10">
            <p className="font-mono text-[11px] text-[#5C5952] mb-3 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> ADDITIONAL STRENGTHS
            </p>
            <div className="flex flex-wrap gap-2">
              {additionalStrengths.map((strength) => (
                <span
                  key={strength}
                  className="px-3 py-1 rounded-full bg-[#EAE7DF] text-xs font-medium text-[#1C1B19] border border-[#1C1B19]/10"
                >
                  {strength}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="inline-flex items-center gap-2 font-serif text-2xl text-[#1C1B19]">
              <GraduationCap className="w-5 h-5" /> Education
            </h3>
            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="rounded-xl bg-[#FAF9F6] border border-[#1C1B19]/10 p-5 shadow-sm hover:shadow-note transition-shadow"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="font-bold text-sm sm:text-base text-[#1C1B19]">
                    {edu.degree}
                  </h4>
                  <span className="shrink-0 font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-[#D5BAFF]/70 text-[#1C1B19]">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-sm font-medium text-[#1C1B19]/80">
                  {edu.institution}
                </p>
                <p className="mt-0.5 text-xs text-[#5C5952]">{edu.location}</p>
              </motion.div>
            ))}
          </div>

          <div className="lg:col-span-7 space-y-4">
            <h3 className="inline-flex items-center gap-2 font-serif text-2xl text-[#1C1B19]">
              <Award className="w-5 h-5" /> Certifications &amp; Credentials
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  whileHover={{ y: -3 }}
                  className={`rounded-sm p-5 shadow-note border border-[#1C1B19]/10 ${cert.tint}`}
                >
                  <p className="font-mono text-[11px] text-[#1C1B19]/75">{cert.issued}</p>
                  <h4 className="mt-1.5 font-bold text-sm text-[#1C1B19] leading-snug">
                    {cert.title}
                  </h4>
                  <p className="mt-2 text-xs font-medium text-[#1C1B19]/80">
                    {cert.issuer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
