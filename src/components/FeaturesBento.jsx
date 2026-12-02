import React from 'react';
import AnimatedContent from './AnimatedContent';
import SpotlightCard from './SpotlightCard';
import Magnet from './Magnet';
import { playHoverSound } from '../utils/soundEffects';
import {
  Boxes,
  WifiOff,
  Zap,
  Users2,
  LineChart,
  Barcode,
  ArrowRight
} from 'lucide-react';

export default function FeaturesBento({ onNavigate }) {
  return (
    <section id="features" className="py-12 sm:py-20 md:py-28 bg-[#070b14] border-b border-slate-800/80 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
            Core Operating Engine
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Everything your business needs <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              to sell, manage, and scale.
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-400">
            Engineered for multi-branch scale, offline speed, and complete gross-margin visibility.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <AnimatedContent
          distance={40}
          duration={0.7}
          stagger={0.08}
          threshold={0.08}
          ease="power3.out"
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-12 gap-4 sm:gap-6"
        >
          {/* Card 1: Large Multi-Branch Inventory Card (Span 8) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#38bdf8"
            intensity={0.22}
            borderGlow={0.85}
            proximity={90}
            onMouseEnter={() => playHoverSound()}
            className="md:col-span-3 lg:col-span-8 bg-slate-900/85 rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-blue-500/15 text-cyan-400 border border-blue-500/25 mb-3 sm:mb-5">
                <Boxes className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
              <span className="ml-2.5 sm:ml-3 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[10px] sm:text-xs font-bold uppercase tracking-wider bg-blue-500/15 text-cyan-300 border border-blue-500/25 rounded-md">
                Multi-Branch Real-Time
              </span>
              <h3 className="text-lg sm:text-3xl font-extrabold text-white mt-2 sm:mt-3 mb-1.5 sm:mb-2">
                Live Inventory Across Every Location &amp; Warehouse
              </h3>
              <p className="text-slate-400 text-xs sm:text-base leading-relaxed max-w-2xl">
                Track purchase orders, supplier shipments, inter-branch transfers, and automated low-stock triggers with zero manual reconciliation.
              </p>
            </div>

            {/* Visual Micro-Widget inside Card */}
            <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-slate-800 grid grid-cols-3 gap-2 sm:gap-3">
              <div className="bg-slate-950/80 p-2.5 sm:p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium truncate">Branch 01 (Mall)</div>
                <div className="text-sm sm:text-lg font-black text-white mt-0.5 sm:mt-1">420 Items</div>
                <span className="text-[10px] sm:text-[11px] text-emerald-400 font-bold">In Stock</span>
              </div>
              <div className="bg-slate-950/80 p-2.5 sm:p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium truncate">Branch 02</div>
                <div className="text-sm sm:text-lg font-black text-white mt-0.5 sm:mt-1">390 Items</div>
                <span className="text-[10px] sm:text-[11px] text-amber-400 font-bold">4 Low</span>
              </div>
              <div className="bg-slate-950/80 p-2.5 sm:p-3.5 rounded-xl border border-slate-800">
                <div className="text-[10px] sm:text-xs text-slate-400 font-medium truncate">Central Hub</div>
                <div className="text-sm sm:text-lg font-black text-white mt-0.5 sm:mt-1">12.4K Units</div>
                <span className="text-[10px] sm:text-[11px] text-cyan-400 font-bold">Auto Sync</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 2: Offline First Architecture (Span 4) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#34d399"
            intensity={0.22}
            borderGlow={0.85}
            proximity={90}
            onMouseEnter={() => playHoverSound()}
            className="md:col-span-3 lg:col-span-4 bg-slate-900/85 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex p-3 rounded-2xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/25 mb-5">
                <WifiOff className="w-6 h-6" />
              </div>
              <span className="ml-3 px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 rounded-md">
                100% Offline-Proof
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-3 mb-2">
                Keep Selling When The Internet Drops
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Network hiccup or power glitch? ManageO queues offline sales, prints receipts, and processes payments without breaking stride. Everything auto-syncs when reconnecting.
              </p>
            </div>

            <div className="mt-6 p-3 bg-emerald-950/50 rounded-xl border border-emerald-500/30 text-xs text-emerald-300 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Offline queue verified: 0 lost tickets</span>
            </div>
          </SpotlightCard>

          {/* Card 3: Deep Financial Auditing & COGS (Span 4) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#c084fc"
            intensity={0.22}
            borderGlow={0.85}
            proximity={90}
            onMouseEnter={() => playHoverSound()}
            className="md:col-span-3 lg:col-span-4 bg-slate-900/85 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex p-3 rounded-2xl bg-purple-500/15 text-purple-400 border border-purple-500/25 mb-5">
                <LineChart className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                Real-Time Profit &amp; COGS
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Know your real profitability instantly. View gross profit, supplier purchase invoices, discounts, and operating net margins down to the exact percentage.
              </p>
            </div>

            <div className="mt-6 p-3.5 bg-purple-950/40 rounded-xl border border-purple-500/25">
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Calculated Gross Margin</span>
                <span className="font-extrabold text-purple-300">17.19%</span>
              </div>
              <div className="flex justify-between items-center text-xs text-slate-300 mt-1">
                <span>Net Profit Generated</span>
                <span className="font-extrabold text-purple-300">Rs. 383,447.68</span>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Lightning Checkout & Barcodes (Span 4) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#fbbf24"
            intensity={0.22}
            borderGlow={0.85}
            proximity={90}
            onMouseEnter={() => playHoverSound()}
            className="md:col-span-3 lg:col-span-4 bg-slate-900/85 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex p-3 rounded-2xl bg-amber-500/15 text-amber-400 border border-amber-500/25 mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                Sub-Second Barcode Engine
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Keep checkout lines flying. Zero-latency item queries, continuous multi-scan mode, and custom price-embedded barcode labels for fast grocery &amp; retail.
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-mono bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-slate-300">
              <Barcode className="w-4 h-4 text-amber-400" />
              <span>Avg scan speed: 0.38 seconds</span>
            </div>
          </SpotlightCard>

          {/* Card 5: Team Roles & Staff Commission (Span 4) */}
          <SpotlightCard
            theme="dark"
            spotlightColor="#22d3ee"
            intensity={0.22}
            borderGlow={0.85}
            proximity={90}
            onMouseEnter={() => playHoverSound()}
            className="md:col-span-3 lg:col-span-4 bg-slate-900/85 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-lg hover:border-slate-700 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex p-3 rounded-2xl bg-cyan-500/15 text-cyan-400 border border-cyan-500/25 mb-5">
                <Users2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">
                Granular Roles &amp; Commissions
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Protect sensitive business figures. Assign custom cashier, manager, and stylist permissions with automated tips, commissions, and shift timeclock logs.
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-slate-400 bg-cyan-950/40 p-3 rounded-xl border border-cyan-500/25">
              <span>Audit Log Trail:</span>
              <span className="font-bold text-cyan-300">100% Action Accountability</span>
            </div>
          </SpotlightCard>
        </AnimatedContent>

        {/* Bottom Banner */}
        <div className="mt-8 sm:mt-12 text-center">
          <Magnet padding={45} magnetStrength={3.5} scale={1.03}>
            <button
              onClick={() => onNavigate('signup')}
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-cyan-300 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 rounded-xl shadow-lg transition-colors"
            >
              <span>Explore all 40+ POS modules</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </Magnet>
        </div>
      </div>
    </section>
  );
}
