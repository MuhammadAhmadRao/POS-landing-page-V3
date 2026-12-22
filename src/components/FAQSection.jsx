import React, { useState } from 'react';
import { HANDOFF_FAQS } from '../data/handoffContent';
import { PUBLIC_LINKS } from '../config/publicLinks';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-20 md:py-28 bg-[#F7F9FF] border-b border-slate-200/80 scroll-mt-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            Frequently Asked Questions
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Clear answers before you sign in
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Scope, workspace availability, role-based access, receipt printing, and offline qualifications.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-3">
          {HANDOFF_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-lg font-bold text-[#0F172A] pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`p-1.5 rounded-full bg-slate-100 text-slate-600 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 bg-blue-50 text-[#0072F5]' : ''
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-4 sm:px-6 pb-5 text-slate-600 text-xs sm:text-base leading-relaxed border-t border-slate-100 pt-3 animate-fade-in">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct App Entry Callout */}
        <div className="mt-10 p-5 sm:p-6 bg-white rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="text-sm font-bold text-[#0F172A]">
              Ready to set up your business workspace?
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              Registration and sign-in run directly on the existing ManageO application.
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PUBLIC_LINKS.loginUrl}
              className="px-4 py-2.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
            >
              Sign In
            </a>
            <a
              href={PUBLIC_LINKS.signupUrl}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold text-white bg-[#0072F5] hover:bg-blue-700 rounded-xl transition-colors"
            >
              <span>Create Account</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
