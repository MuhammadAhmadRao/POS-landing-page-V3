import React, { useState } from 'react';
import { AVAILABLE_PANELS } from '../data/handoffContent';
import { PUBLIC_LINKS } from '../config/publicLinks';
import {
  Laptop,
  Smartphone,
  Printer,
  WifiOff,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';

export default function DeviceFreedomSection() {
  const [mobileSlug, setMobileSlug] = useState('retail');
  const activePanel = AVAILABLE_PANELS.find((p) => p.slug === mobileSlug) || AVAILABLE_PANELS[0];

  return (
    <section
      id="devices"
      className="py-16 sm:py-20 md:py-28 bg-[#F7F9FF] border-b border-slate-200/80 scroll-mt-16 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-bold uppercase tracking-wider mb-3">
            Responsive Web, Hardware &amp; Scoped Offline
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Built for desktop counters{' '}
            <span className="text-[#0072F5]">and mobile oversight.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Access ManageO POS in modern browsers, pair compatible local printing setups via Settings, and use scoped offline retail checkout where prepared.
          </p>
        </div>

        {/* 4 Qualified Infrastructure Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12 sm:mb-16">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/90 shadow-xs">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-[#0072F5] flex items-center justify-center mb-4">
              <Laptop className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2">
              Desktop Web Operations
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Full multi-panel desktop views engineered for daily point-of-sale billing, inventory control, scheduling, and accounting oversight.
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/90 shadow-xs">
            <div className="w-11 h-11 rounded-2xl bg-purple-50 text-[#8024E8] flex items-center justify-center mb-4">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2">
              Responsive Mobile Layouts
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Adaptive 390px web layouts let owners and practitioners inspect KPIs, appointments, and performance directly from phone browsers.
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/90 shadow-xs">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4">
              <WifiOff className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2">
              Scoped Retail Offline Billing
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Prepared and authorized Retail Store stations support local cached cash billing during drops, followed by reconnection reconciliation.
            </p>
          </div>

          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/90 shadow-xs">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4">
              <Printer className="w-5 h-5" />
            </div>
            <h3 className="text-base sm:text-lg font-bold text-[#0F172A] mb-2">
              Receipt &amp; Local Agent Setup
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Configure receipt templates and pair compatible local printers/scanners through the ManageO local Agent inside Settings.
            </p>
          </div>
        </div>

        {/* Interactive Mobile Proof + Honest Qualifications Card */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-10 text-white shadow-2xl border border-slate-800">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/15 border border-blue-400/30 rounded-full text-xs font-bold text-cyan-300 uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Real Operational Scope</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                Transparent capabilities across{' '}
                <span className="text-cyan-400">browsers, printing, and access.</span>
              </h3>

              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Role-governed 10-area Settings:</strong> Separate grants for business branding, business hours, tax/pricing, receipts, discount limits, cart/payments, hardware/printing, notifications, and security.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Qualified retail offline workflow:</strong> Offline cash checkout applies to Retail workspaces with online preparation, device authorization, and local storage—requiring sync reconciliation when online.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Honest hardware &amp; reminders scope:</strong> Printing uses compatible configured stations/Agent pairing, and reminders depend on enabled channels and consent.
                  </span>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={PUBLIC_LINKS.signupUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#0072F5] hover:bg-blue-600 text-white font-bold text-xs sm:text-sm rounded-xl transition-colors"
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={PUBLIC_LINKS.loginUrl}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs sm:text-sm rounded-xl border border-slate-700 transition-colors"
                >
                  <span>Sign In</span>
                </a>
              </div>
            </div>

            {/* Right: Mobile Web Capture Previewer */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="inline-flex p-1 bg-slate-950 rounded-xl border border-slate-800 mb-4">
                {AVAILABLE_PANELS.map((panel) => {
                  const selected = mobileSlug === panel.slug;
                  return (
                    <button
                      key={panel.slug}
                      type="button"
                      onClick={() => setMobileSlug(panel.slug)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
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

              <div className="w-56 sm:w-64 rounded-[28px] border-4 border-slate-700 bg-white overflow-hidden shadow-2xl max-h-[380px] overflow-y-auto">
                <img
                  src={activePanel.captures.mobile.src}
                  alt={activePanel.captures.mobile.alt}
                  loading="lazy"
                  className="w-full h-auto block"
                />
              </div>
              <div className="text-[11px] text-slate-400 text-center mt-2.5 max-w-xs">
                {activePanel.captures.mobile.caption}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
