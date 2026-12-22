import React, { useState } from 'react';
import { ONBOARDING_STEPS, WORKFLOW_SPOTLIGHTS } from '../data/handoffContent';
import { PUBLIC_LINKS } from '../config/publicLinks';
import { ArrowRight, CheckCircle2, ShoppingBag, Stethoscope } from 'lucide-react';

export default function HowItWorksSection() {
  const [spotlight, setSpotlight] = useState('retail');
  const activeFlow = WORKFLOW_SPOTLIGHTS[spotlight];

  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 md:py-28 bg-white border-b border-slate-200/70 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3">
            Account &amp; Workflow Journey
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            From signup to daily operations{' '}
            <span className="text-[#0072F5]">without guesswork.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Accounts, branch access, and workspace interfaces all live inside the ManageO application.
          </p>
        </div>

        {/* 3-Step Onboarding Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-12 sm:mb-16">
          {ONBOARDING_STEPS.map((item) => (
            <div
              key={item.step}
              className="bg-[#F7F9FF] rounded-2xl sm:rounded-3xl p-6 border border-slate-200/80 relative"
            >
              <span className="inline-block font-mono text-xs font-extrabold px-2.5 py-1 rounded-lg bg-[#0072F5]/10 text-[#0072F5] mb-4">
                STEP {item.step}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] mb-2">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Workflow Spotlight Switcher */}
        <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 shadow-xl border border-slate-800">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-800">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                Workflow Spotlight
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-1">
                See how day-to-day execution runs inside the panel
              </h3>
            </div>

            <div className="inline-flex p-1 bg-slate-950 rounded-xl border border-slate-800 self-start">
              <button
                type="button"
                onClick={() => setSpotlight('retail')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                  spotlight === 'retail'
                    ? 'bg-[#0072F5] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Retail Sale</span>
              </button>
              <button
                type="button"
                onClick={() => setSpotlight('clinic')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors ${
                  spotlight === 'clinic'
                    ? 'bg-[#8024E8] text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Clinic Booking &amp; Package</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {activeFlow.steps.map((st, idx) => (
              <div
                key={idx}
                className="bg-slate-800/75 rounded-2xl p-5 border border-slate-700/80 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 mb-2.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>0{idx + 1}. {st.title}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {st.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <p className="text-xs text-slate-400">
              One email identifies each user account; permissions restrict visible counters, branches, and settings cleanly.
            </p>
            <a
              href={PUBLIC_LINKS.signupUrl}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-100 text-slate-950 text-xs font-bold transition-colors shrink-0"
            >
              <span>Create Account</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#0072F5]" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

