import React, { useState } from 'react';
import { PUBLIC_LINKS } from '../config/publicLinks';
import { BRAND_IDENTITY, AVAILABLE_PANELS } from '../data/handoffContent';
import { ArrowRight, CheckCircle2, ChevronRight, Layers } from 'lucide-react';

export default function Hero() {
  const [heroSlug, setHeroSlug] = useState('retail');
  const activePanel = AVAILABLE_PANELS.find((p) => p.slug === heroSlug) || AVAILABLE_PANELS[0];
  const heroCapture = activePanel.captures.dashboard;

  const jumpToWorkspace = (slug) => {
    window.dispatchEvent(new CustomEvent('manageo:select-panel', { detail: slug }));
    const el = document.getElementById('solutions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      className="relative pt-24 pb-14 sm:pt-32 sm:pb-20 md:pt-36 md:pb-24 overflow-hidden bg-gradient-to-b from-[#F7F9FF] via-white to-[#F7F9FF]"
    >
      {/* Subtle Ambient Brand Radial Highlights */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[560px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-36 left-1/4 w-[520px] h-[520px] bg-[#0072F5]/10 rounded-full blur-[120px]" />
        <div className="absolute top-8 right-1/4 w-[460px] h-[460px] bg-[#00D5FF]/12 rounded-full blur-[110px]" />
        <div className="absolute top-36 right-1/3 w-[360px] h-[360px] bg-[#8024E8]/8 rounded-full blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Availability Pill */}
        <div className="flex justify-center mb-5 sm:mb-6">
          <a
            href="#solutions"
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 shadow-xs hover:border-[#0072F5]/40 transition-colors group"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#0072F5] animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold text-slate-800">
              3 Dedicated Workspaces Live: Retail · Salon &amp; Beauty · Aesthetic Clinic
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-[#0072F5] transition-transform group-hover:translate-x-0.5 shrink-0" />
          </a>
        </div>

        {/* Hero Typography & External App CTAs */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-5xl lg:text-[64px] font-extrabold text-[#0F172A] tracking-tight leading-[1.09] mb-5">
            {BRAND_IDENTITY.heroHeadlinePrefix}{' '}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-[#0062FF] via-[#008CFF] to-[#00B8F5] bg-clip-text text-transparent">
              {BRAND_IDENTITY.heroHeadlineAccent}
            </span>
          </h1>

          <p className="text-sm sm:text-lg lg:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto">
            {BRAND_IDENTITY.heroSubheading}
          </p>

          {/* Primary / Secondary External CTAs */}
          <div className="flex flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mt-7 sm:mt-9">
            <a
              href={PUBLIC_LINKS.signupUrl}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 text-sm sm:text-base font-bold text-white bg-gradient-to-r from-[#0062FF] via-[#0072F5] to-[#00A8FF] hover:brightness-105 active:scale-[0.98] rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-200"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </a>

            <a
              href={PUBLIC_LINKS.loginUrl}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:px-7 sm:py-4 text-sm sm:text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 active:scale-[0.98] rounded-xl shadow-sm hover:shadow transition-all duration-200"
            >
              <span>Sign In</span>
            </a>

            <a
              href="#solutions"
              className="hidden md:inline-flex items-center justify-center gap-1.5 px-5 py-4 text-sm font-bold text-slate-600 hover:text-[#0072F5] transition-colors"
            >
              <Layers className="w-4 h-4" />
              <span>Explore Workspaces</span>
            </a>
          </div>

          {/* Truthful Scope Checkpoints */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-5 sm:gap-x-7 mt-6 sm:mt-8 text-xs sm:text-sm text-slate-600 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#0072F5] shrink-0" />
              <span>Shared branch &amp; stock core</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#8024E8] shrink-0" />
              <span>Service bookings &amp; session plans</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Role-based team access</span>
            </div>
          </div>
        </div>

        {/* Real ManageO App Screenshot Showcase Frame */}
        <div className="relative max-w-5xl mx-auto">
          <div
            className={`absolute -inset-2 rounded-3xl opacity-20 blur-2xl -z-10 transition-colors duration-300 ${
              activePanel.accent === 'purple'
                ? 'bg-gradient-to-r from-[#8024E8] to-[#0072F5]'
                : 'bg-gradient-to-r from-[#0062FF] to-[#00D5FF]'
            }`}
          />

          <div className="bg-slate-900 rounded-2xl sm:rounded-3xl p-2 sm:p-3.5 shadow-2xl border border-slate-800 overflow-hidden">
            {/* Browser Top Chrome + Panel Preview Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-2.5 sm:px-3.5 py-2 border-b border-slate-800 mb-2">
              <div className="flex items-center gap-2.5">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400 hidden sm:inline">
                  manageo-pos{heroCapture.route} · {activePanel.name}
                </span>
              </div>

              {/* Switch which real workspace dashboard appears in Hero */}
              <div className="inline-flex items-center gap-1 bg-slate-950/90 p-1 rounded-xl border border-slate-800">
                {AVAILABLE_PANELS.map((panel) => {
                  const selected = heroSlug === panel.slug;
                  return (
                    <button
                      key={panel.slug}
                      type="button"
                      onClick={() => setHeroSlug(panel.slug)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                        selected
                          ? panel.accent === 'purple'
                            ? 'bg-[#8024E8] text-white'
                            : 'bg-[#0072F5] text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {panel.shortName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Proportional 16:10 Real Capture Image */}
            <div className="rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 aspect-[16/10]">
              <img
                src={heroCapture.src}
                alt={heroCapture.alt}
                width={1600}
                height={1000}
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Honest Truthful Capture Caption Footer */}
            <div className="px-3 py-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-400">
              <span>{heroCapture.caption}</span>
              <button
                type="button"
                onClick={() => jumpToWorkspace(activePanel.slug)}
                className="text-cyan-400 hover:text-cyan-300 font-bold inline-flex items-center gap-1 shrink-0"
              >
                <span>Inspect {activePanel.name} workflows</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* 3 Available Solution Anchor Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 max-w-5xl mx-auto mt-8 sm:mt-12">
          {AVAILABLE_PANELS.map((panel) => {
            const isPurple = panel.accent === 'purple';
            return (
              <button
                key={panel.slug}
                type="button"
                onClick={() => jumpToWorkspace(panel.slug)}
                className={`text-left flex items-center gap-3.5 p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all cursor-pointer group ${
                  isPurple ? 'hover:border-[#8024E8]/60' : 'hover:border-[#0072F5]/60'
                }`}
              >
                <div
                  className={`p-3 rounded-xl shrink-0 transition-colors ${
                    isPurple ? 'bg-purple-50 group-hover:bg-purple-100' : 'bg-blue-50 group-hover:bg-blue-100'
                  }`}
                >
                  <img src={panel.icon} alt="" className="w-6 h-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <span className="truncate">{panel.name}</span>
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ${
                        isPurple ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      Available
                    </span>
                  </div>
                  <div className="text-xs text-slate-500 truncate mt-0.5">{panel.audience}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
