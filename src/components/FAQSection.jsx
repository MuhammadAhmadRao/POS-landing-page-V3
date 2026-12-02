import React, { useState } from 'react';
import { FAQS } from '../data/mockData';
import { ChevronDown, MessageSquare } from 'lucide-react';
import { playToggleSound } from '../utils/soundEffects';

export default function FAQSection({ onNavigate }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    const opening = openIndex !== idx;
    playToggleSound(opening);
    setOpenIndex(opening ? idx : -1);
  };

  return (
    <section id="faq" className="py-12 sm:py-20 md:py-28 bg-[#0b1120] border-b border-slate-800/80 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
            Questions &amp; Answers
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-400">
            Have questions about migrating from Square or setting up your branches? We have answers.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3.5">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isOpen
                    ? 'bg-slate-900 border-cyan-500/40 shadow-lg shadow-cyan-500/5'
                    : 'bg-slate-900/70 border-slate-800 hover:border-slate-700'
                }`}
              >
                <button
                  data-no-sound="true"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-white pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`p-1.5 rounded-full shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 bg-cyan-500/15 text-cyan-400'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800 pt-3 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Helpdesk Callout */}
        <div className="mt-12 p-6 bg-slate-900/90 rounded-2xl border border-slate-800 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="p-3 bg-cyan-500/15 text-cyan-400 border border-cyan-500/20 rounded-xl">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Still have questions regarding your branch setup?</div>
              <div className="text-xs text-slate-400">Our POS product specialists are available 24/7 on live chat and phone.</div>
            </div>
          </div>

          <button
            onClick={() => onNavigate('signup')}
            className="px-5 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 rounded-xl transition-all whitespace-nowrap shadow-md shadow-cyan-500/15"
          >
            Talk to POS Specialist
          </button>
        </div>
      </div>
    </section>
  );
}
