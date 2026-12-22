import React from 'react';
import { SHARED_CAPABILITIES } from '../data/handoffContent';
import { PUBLIC_LINKS } from '../config/publicLinks';
import {
  ShoppingCart,
  Boxes,
  CalendarCheck2,
  Layers,
  ShieldCheck,
  ArrowRight,
  Check,
} from 'lucide-react';

const iconMap = {
  'sell-in-control': ShoppingCart,
  'know-your-stock': Boxes,
  'service-operations': CalendarCheck2,
  'packages-usage': Layers,
  'team-access': ShieldCheck,
};

const toneMap = {
  blue: {
    iconWrap: 'bg-blue-50 text-[#0072F5] border-blue-100',
    badge: 'bg-blue-100 text-blue-800',
    footer: 'bg-blue-50/70 border-blue-100 text-blue-900',
  },
  cyan: {
    iconWrap: 'bg-cyan-50 text-cyan-700 border-cyan-100',
    badge: 'bg-cyan-100 text-cyan-900',
    footer: 'bg-cyan-50/70 border-cyan-100 text-cyan-900',
  },
  purple: {
    iconWrap: 'bg-purple-50 text-[#8024E8] border-purple-100',
    badge: 'bg-purple-100 text-purple-900',
    footer: 'bg-purple-50/70 border-purple-100 text-purple-900',
  },
  indigo: {
    iconWrap: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    badge: 'bg-indigo-100 text-indigo-900',
    footer: 'bg-indigo-50/70 border-indigo-100 text-indigo-900',
  },
  emerald: {
    iconWrap: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    badge: 'bg-emerald-100 text-emerald-900',
    footer: 'bg-emerald-50/70 border-emerald-100 text-emerald-900',
  },
};

export default function FeaturesBento() {
  return (
    <section id="features" className="py-16 sm:py-20 md:py-28 bg-[#F7F9FF] border-b border-slate-200/70 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100/90 text-blue-800 text-xs font-bold uppercase tracking-wider mb-3">
            Shared Platform Capabilities
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Built on a single core.{' '}
            <span className="text-[#0072F5]">Tailored per sector.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Shared business identity, inventory, purchasing, sales, reporting, and role permissions—paired with specialized service screens where your panel needs them.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 sm:gap-6">
          {SHARED_CAPABILITIES.map((cap, idx) => {
            const Icon = iconMap[cap.id] || ShoppingCart;
            const tone = toneMap[cap.tone] || toneMap.blue;

            return (
              <div
                key={cap.id}
                className={`${idx === 0 ? 'md:col-span-2' : 'md:col-span-1'} ${cap.span} bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className={`inline-flex p-3 rounded-2xl border ${tone.iconWrap}`}>
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </div>
                    <span className={`px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md ${tone.badge}`}>
                      {cap.badge}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {cap.description}
                  </p>
                </div>

                <div className={`mt-6 p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${tone.footer}`}>
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{cap.highlight}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-10 sm:mt-12 text-center">
          <a
            href={PUBLIC_LINKS.signupUrl}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold text-[#0072F5] bg-white hover:bg-blue-50 border border-blue-200 rounded-xl shadow-xs transition-colors"
          >
            <span>Create Account in ManageO App</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
