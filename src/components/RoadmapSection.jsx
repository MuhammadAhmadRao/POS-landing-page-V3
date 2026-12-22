import React from 'react';
import { PLANNED_SECTORS, FUTURE_RETAIL_CONCEPTS } from '../data/handoffContent';
import { Clock, Sparkles } from 'lucide-react';

export default function RoadmapSection() {
  return (
    <section
      id="roadmap"
      className="py-16 sm:py-20 md:py-28 bg-white border-b border-slate-200/70 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-100 text-purple-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Clock className="w-3.5 h-3.5" />
            Planned Roadmap Directions
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Built to grow with{' '}
            <span className="bg-gradient-to-r from-[#0072F5] to-[#8024E8] bg-clip-text text-transparent">
              more industries.
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Alongside our 3 live workspaces (Retail Store, Salon &amp; Beauty, and Aesthetic Clinic), these 6 sectors represent planned future directions under exploration. Release dates are unscheduled until verified and approved.
          </p>
        </div>

        {/* 6 Planned Sectors Grid (Icons + Clear Planned Badges Only — No Fake Dashboards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10">
          {PLANNED_SECTORS.map((sector) => (
            <div
              key={sector.slug}
              className="bg-[#F7F9FF] rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/80 flex items-start gap-4 hover:border-slate-300 transition-colors"
            >
              <div className="p-3 rounded-2xl bg-white border border-slate-200/80 shadow-xs shrink-0">
                <img src={sector.icon} alt="" className="w-6 h-6" />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <h3 className="text-base font-extrabold text-[#0F172A]">
                    {sector.name}
                  </h3>
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-200/80 text-slate-700 rounded-full shrink-0">
                    Planned · Coming Soon
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {sector.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Possible Retail Specialization Concepts Banner */}
        <div className="bg-[#F7F9FF] rounded-2xl p-5 sm:p-6 border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#0072F5]" />
              <span>Retail Template Concepts Under Exploration</span>
            </div>
            <p className="text-xs text-slate-500">
              Suggested retail store configurations for future review—distinct from separately verified panels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FUTURE_RETAIL_CONCEPTS.map((concept) => (
              <span
                key={concept}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700"
              >
                {concept}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

