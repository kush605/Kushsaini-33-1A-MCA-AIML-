import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const {
    personalInfo,
    skills,
    experience,
    education,
    certifications,
    additionalStrengths,
  } = portfolioData;

  const handleDownloadTextResume = () => {
    const lines = [
      personalInfo.name.toUpperCase(),
      `${personalInfo.phone} | ${personalInfo.email} | ${personalInfo.location} | LinkedIn: ${personalInfo.linkedinDisplay}`,
      '',
      'PROFESSIONAL SUMMARY',
      personalInfo.summary,
      '',
      'TECHNICAL SKILLS',
      ...skills.map((s) => `${s.category}: ${s.items.join(', ')}`),
      '',
      'PROFESSIONAL EXPERIENCE',
      ...experience.flatMap((exp) => [
        `${exp.role} | ${exp.company} (${exp.period} | ${exp.mode}${
          exp.location !== exp.mode ? ` | ${exp.location}` : ''
        })`,
        ...exp.bullets.map((b) => `  - ${b}`),
        '',
      ]),
      'EDUCATION',
      ...education.map(
        (e) => `${e.degree} | ${e.institution} (${e.location} | ${e.period})`
      ),
      '',
      'CERTIFICATIONS & CREDENTIALS',
      ...certifications.map((c) => `${c.title} — ${c.issuer} (${c.issued})`),
      '',
      'ADDITIONAL STRENGTHS',
      additionalStrengths.join(' • '),
    ];

    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Kush_Saini_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#1C1B19]/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF9F6] border border-[#1C1B19]/15 shadow-2xl p-6 sm:p-8"
          >
            <div className="no-print flex flex-wrap items-center justify-between gap-3 pb-4 mb-6 border-b border-[#1C1B19]/10">
              <span className="font-mono text-xs text-[#5C5952]">
                Resume Preview · Single Source of Truth
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAE7DF] hover:bg-[#FCE073] text-xs font-semibold text-[#1C1B19] transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print / Save PDF
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTextResume}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1C1B19] hover:bg-[#33312E] text-xs font-semibold text-white transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download .TXT
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume modal"
                  className="p-1.5 rounded-full hover:bg-[#EAE7DF] text-[#1C1B19]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="space-y-6 text-[#1C1B19]">
              <header className="text-center border-b border-[#1C1B19]/15 pb-4">
                <h2 className="font-serif text-3xl sm:text-4xl tracking-tight">
                  {personalInfo.name}
                </h2>
                <p className="mt-1.5 text-xs text-[#5C5952]">
                  {personalInfo.phone} &nbsp;|&nbsp; {personalInfo.email} &nbsp;|&nbsp;{' '}
                  {personalInfo.location} &nbsp;|&nbsp; {personalInfo.linkedinDisplay}
                </p>
              </header>

              <section>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#1C1B19]/15 pb-1 mb-2">
                  Professional Summary
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#1C1B19]/90">
                  {personalInfo.summary}
                </p>
              </section>

              <section>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#1C1B19]/15 pb-1 mb-2">
                  Technical Skills
                </h3>
                <div className="space-y-1 text-xs sm:text-sm">
                  {skills.map((s) => (
                    <p key={s.category}>
                      <span className="font-semibold">{s.category}:</span>{' '}
                      <span className="text-[#1C1B19]/85">{s.items.join(', ')}</span>
                    </p>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#1C1B19]/15 pb-1 mb-2">
                  Professional Experience
                </h3>
                <div className="space-y-4">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <p className="font-bold text-sm">
                        {exp.role} <span className="font-normal">| {exp.company}</span>
                      </p>
                      <p className="text-xs italic text-[#5C5952] mb-1.5">
                        {exp.period} | {exp.mode}
                        {exp.location !== exp.mode ? ` | ${exp.location}` : ''}
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-[#1C1B19]/85">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#1C1B19]/15 pb-1 mb-2">
                  Education
                </h3>
                <div className="space-y-2 text-xs sm:text-sm">
                  {education.map((edu) => (
                    <div key={edu.degree}>
                      <p className="font-bold">
                        {edu.degree} <span className="font-normal">| {edu.institution}</span>
                      </p>
                      <p className="text-xs text-[#5C5952]">
                        {edu.location} | {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#1C1B19]/15 pb-1 mb-2">
                  Certifications &amp; Credentials
                </h3>
                <ul className="space-y-1 text-xs sm:text-sm">
                  {certifications.map((c) => (
                    <li key={c.title}>
                      <span className="font-semibold">{c.title}</span> — {c.issuer} ({c.issued})
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider border-b border-[#1C1B19]/15 pb-1 mb-2">
                  Additional Strengths
                </h3>
                <p className="text-xs sm:text-sm text-[#1C1B19]/85">
                  {additionalStrengths.join(' • ')}
                </p>
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
