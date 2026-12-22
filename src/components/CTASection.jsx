import React from 'react';
import { PUBLIC_LINKS } from '../config/publicLinks';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-[#0F172A] text-white relative overflow-hidden">
      {/* Subtle Brand Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[340px] bg-[#0072F5]/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-5">
          ManageO POS Application
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] mb-5">
          Run your store, salon, or clinic{' '}
          <span className="bg-gradient-to-r from-[#008CFF] via-[#00D5FF] to-cyan-300 bg-clip-text text-transparent">
            inside one workspace.
          </span>
        </h2>

        <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
          Create an account in the ManageO app to configure your branches, roles, and products—or sign in directly to access your existing workspace.
        </p>

        {/* Direct External Application Links */}
        <div className="flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4">
          <a
            href={PUBLIC_LINKS.signupUrl}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-9 sm:py-4 text-sm sm:text-base font-bold text-[#0F172A] bg-white hover:bg-slate-100 active:scale-[0.98] rounded-xl shadow-xl transition-all duration-200"
          >
            <span>Create Account</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#0072F5]" />
          </a>

          <a
            href={PUBLIC_LINKS.loginUrl}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white bg-slate-800/90 hover:bg-slate-800 border border-slate-700 active:scale-[0.98] rounded-xl transition-all duration-200"
          >
            <span>Sign In</span>
          </a>
        </div>

        {/* Truthful Checkpoints */}
        <div className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 mt-8 sm:mt-10 text-xs sm:text-sm text-slate-400">
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>Retail Store · Salon &amp; Beauty · Aesthetic Clinic</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-cyan-400" />
            <span>Permission-scoped business access</span>
          </div>
        </div>
      </div>
    </section>
  );
}
