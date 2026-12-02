import React from 'react';
import AnimatedContent from './AnimatedContent';
import SpotlightCard from './SpotlightCard';
import { playHoverSound } from '../utils/soundEffects';
import {
  Laptop,
  Tablet,
  WifiOff,
  Printer,
  CheckCircle2,
  Zap,
  ArrowRight
} from 'lucide-react';

export default function DeviceFreedomSection({ onNavigate }) {
  return (
    <section id="devices" className="py-12 sm:py-20 md:py-28 bg-[#0b1120] border-b border-slate-800/80 scroll-mt-16 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Zero Proprietary Hardware Required
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Run on any device you already own. <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              No expensive hardware traps.
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-400">
            ManageO runs directly in modern web browsers and as an installable app on PC, Mac, iPad, Android tablets, or phones.
          </p>
        </div>

        {/* 4 Feature Highlights Grid — 2x2 compact bento on mobile, 4-col on desktop */}
        <AnimatedContent
          distance={36}
          duration={0.65}
          stagger={0.08}
          threshold={0.08}
          ease="power3.out"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mb-10 sm:mb-16"
        >
          <SpotlightCard
            theme="dark"
            spotlightColor="#38bdf8"
            intensity={0.22}
            borderGlow={0.85}
            proximity={75}
            onMouseEnter={() => playHoverSound()}
            className="bg-slate-900/80 hover:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-800 hover:border-slate-700 shadow-lg transition-all duration-300 group"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-blue-500/15 text-blue-400 flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <Laptop className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-white mb-1 sm:mb-2">Windows &amp; Mac</h3>
            <p className="text-[11px] sm:text-sm text-slate-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
              Run on any desktop computer, laptop, or all-in-one touch monitor with keyboard shortcuts or touch gestures.
            </p>
            <div className="hidden sm:flex mt-4 pt-4 border-t border-slate-800 items-center gap-2 text-xs font-semibold text-cyan-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Chrome, Edge, Safari ready</span>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="dark"
            spotlightColor="#c084fc"
            intensity={0.22}
            borderGlow={0.85}
            proximity={75}
            onMouseEnter={() => playHoverSound()}
            className="bg-slate-900/80 hover:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-800 hover:border-slate-700 shadow-lg transition-all duration-300 group"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-purple-500/15 text-purple-400 flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-purple-600 group-hover:text-white transition-colors">
              <Tablet className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-white mb-1 sm:mb-2">iPads &amp; Tablets</h3>
            <p className="text-[11px] sm:text-sm text-slate-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
              Sleek, wireless counter setup for boutiques, hair salons, and cafes on any standard tablet stand.
            </p>
            <div className="hidden sm:flex mt-4 pt-4 border-t border-slate-800 items-center gap-2 text-xs font-semibold text-purple-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Any standard tablet stand</span>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="dark"
            spotlightColor="#34d399"
            intensity={0.22}
            borderGlow={0.85}
            proximity={75}
            onMouseEnter={() => playHoverSound()}
            className="bg-slate-900/80 hover:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-800 hover:border-slate-700 shadow-lg transition-all duration-300 group"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
              <WifiOff className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-white mb-1 sm:mb-2">Offline Resilient</h3>
            <p className="text-[11px] sm:text-sm text-slate-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
              Built for Pakistani internet drops and load shedding. Keep scanning and billing without Wi-Fi.
            </p>
            <div className="hidden sm:flex mt-4 pt-4 border-t border-slate-800 items-center gap-2 text-xs font-semibold text-emerald-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero downtime guarantee</span>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="dark"
            spotlightColor="#fbbf24"
            intensity={0.22}
            borderGlow={0.85}
            proximity={75}
            onMouseEnter={() => playHoverSound()}
            className="bg-slate-900/80 hover:bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-800 hover:border-slate-700 shadow-lg transition-all duration-300 group"
          >
            <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-amber-600 group-hover:text-white transition-colors">
              <Printer className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <h3 className="text-sm sm:text-lg font-bold text-white mb-1 sm:mb-2">Any Peripherals</h3>
            <p className="text-[11px] sm:text-sm text-slate-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
              Plug in any 58mm/80mm thermal printer, USB/Bluetooth barcode scanner, and cash drawer.
            </p>
            <div className="hidden sm:flex mt-4 pt-4 border-t border-slate-800 items-center gap-2 text-xs font-semibold text-amber-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Plug-and-play setup</span>
            </div>
          </SpotlightCard>
        </AnimatedContent>

        {/* Offline vs Online Live Comparison Banner */}
        <AnimatedContent
          distance={44}
          duration={0.75}
          threshold={0.08}
          ease="power3.out"
          className="bg-gradient-to-br from-slate-900 to-[#070b14] rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden shadow-2xl border border-slate-800"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/15 border border-blue-500/30 rounded-full text-xs font-bold text-cyan-300 uppercase tracking-wider">
                <Zap className="w-3.5 h-3.5 text-cyan-400" />
                <span>Engineered for Pakistani Infrastructure</span>
              </div>
              <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
                No Internet? No Electricity? <br />
                <span className="text-cyan-400">Your Checkout Counter Keeps Ringing.</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                When internet connections fail or generator switchovers happen, ManageO seamlessly stores invoices in encrypted local browser memory. Receipts print normally, barcodes continue scanning, and Khata balances stay accurate.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs text-slate-300">
                <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Local IndexedDB Encrypted Storage</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Instant Multi-Branch Background Sync</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-950/90 rounded-2xl p-5 border border-slate-800 space-y-3 font-mono text-xs shadow-inner">
              <div className="flex items-center justify-between text-slate-400 pb-2 border-b border-slate-800">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-slate-200 font-bold font-sans">Live Counter Status</span>
                </span>
                <span className="text-[11px] text-emerald-400 font-sans font-semibold">Offline Ready</span>
              </div>

              <div className="space-y-2 text-slate-300">
                <div className="flex justify-between p-2 bg-slate-900 rounded-lg">
                  <span className="text-slate-400 font-sans">Active Connection:</span>
                  <span className="text-white font-bold font-sans">Simulated Wi-Fi / Local Cache</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-900 rounded-lg">
                  <span className="text-slate-400 font-sans">Offline Sales Queued:</span>
                  <span className="text-emerald-400 font-bold font-sans">0 (All Synced to Cloud)</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-900 rounded-lg">
                  <span className="text-slate-400 font-sans">Thermal Receipt Printer:</span>
                  <span className="text-cyan-400 font-bold font-sans">Connected (58mm/80mm ESC/POS)</span>
                </div>
                <div className="flex justify-between p-2 bg-slate-900 rounded-lg">
                  <span className="text-slate-400 font-sans">FBR Digital Invoice Mode:</span>
                  <span className="text-amber-400 font-bold font-sans">Active (FBR POS Ready)</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('signup')}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-sans font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-cyan-500/15"
                >
                  <span>Test ManageO On Your Device Free</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
