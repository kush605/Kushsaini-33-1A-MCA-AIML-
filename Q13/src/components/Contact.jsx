import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Contact({ onOpenResume }) {
  const [copiedField, setCopiedField] = useState(null);
  const { personalInfo } = portfolioData;

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      setCopiedField(null);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      icon: Mail,
      tint: 'bg-[#FCE073]',
      copyable: true,
    },
    {
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`,
      icon: Phone,
      tint: 'bg-[#BEEFD0]',
      copyable: true,
    },
    {
      label: 'LinkedIn',
      value: personalInfo.linkedinDisplay,
      href: personalInfo.linkedin,
      icon: Linkedin,
      tint: 'bg-[#BCE2FF]',
      external: true,
    },
    {
      label: 'Location',
      value: personalInfo.location,
      href: null,
      icon: MapPin,
      tint: 'bg-[#D5BAFF]',
    },
  ];

  return (
    <section id="contact" className="py-16 sm:py-24 border-t border-[#1C1B19]/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
          className="rounded-3xl bg-[#FAF9F6] border border-[#1C1B19]/10 p-6 sm:p-10 shadow-note"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#1C1B19]/10">
            <div>
              <p className="font-mono text-xs text-[#5C5952] uppercase tracking-wider">
                04 · Get in Touch
              </p>
              <h2 className="mt-1 font-serif text-3xl sm:text-5xl text-[#1C1B19] tracking-tight">
                Open to AI/ML &amp; Generative AI Roles
              </h2>
              <p className="mt-2 text-sm text-[#5C5952] max-w-xl">
                Looking to collaborate on AI/ML workflows, Generative AI applications, prompt design, or creative technical projects? Let&apos;s connect.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1C1B19] text-white text-sm font-semibold hover:bg-[#33312E] transition-colors shadow-pill"
            >
              <Download className="w-4 h-4" />
              Download Resume
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-xl bg-[#EAE7DF]/60 border border-[#1C1B19]/10 p-4 flex flex-col justify-between gap-3"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-9 h-9 rounded-lg ${item.tint} flex items-center justify-center text-[#1C1B19]`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.label, item.value)}
                        aria-label={`Copy ${item.label}`}
                        className="text-[11px] font-mono inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/80 hover:bg-white text-[#1C1B19] border border-[#1C1B19]/10 transition-colors"
                      >
                        {copiedField === item.label ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-700" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" /> Copy
                          </>
                        )}
                      </button>
                    )}
                  </div>

                  <div>
                    <p className="font-mono text-[11px] text-[#5C5952]">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? '_blank' : undefined}
                        rel={item.external ? 'noopener noreferrer' : undefined}
                        className="mt-0.5 block text-xs sm:text-sm font-semibold text-[#1C1B19] hover:underline break-all"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-xs sm:text-sm font-semibold text-[#1C1B19]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
