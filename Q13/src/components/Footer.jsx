import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer({ onOpenResume }) {
  const { personalInfo } = portfolioData;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="no-print border-t border-[#1C1B19]/10 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-serif text-xl text-[#1C1B19]">{personalInfo.name}</p>
          <p className="text-xs text-[#5C5952]">
            {personalInfo.role} · {personalInfo.location}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium">
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-[#1C1B19]/80 hover:text-[#1C1B19] hover:underline"
          >
            Email
          </a>
          <span className="text-[#1C1B19]/25">·</span>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 text-[#1C1B19]/80 hover:text-[#1C1B19] hover:underline"
          >
            LinkedIn <ArrowUpRight className="w-3 h-3" />
          </a>
          <span className="text-[#1C1B19]/25">·</span>
          <button
            type="button"
            onClick={onOpenResume}
            className="text-[#1C1B19]/80 hover:text-[#1C1B19] hover:underline"
          >
            Resume
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF9F6] border border-[#1C1B19]/10 text-[#1C1B19] hover:bg-[#FCE073] transition-colors shadow-sm"
          >
            Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
