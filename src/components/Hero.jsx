import React, { useRef } from 'react';
import heroDashboardImg from '../assets/PHOTO-2026-11-23-15-37-29.jpg';
import VariableProximity from './VariableProximity';
import GradientASCII from './GradientASCII';
import AnimatedContent from './AnimatedContent';
import SpotlightCard from './SpotlightCard';
import Magnet from './Magnet';
import GlareHover from './GlareHover';
import { playHoverSound, playSuccessSound } from '../utils/soundEffects';
import {
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Sparkles,
  ShoppingBag,
  ChevronRight,
  UtensilsCrossed
} from 'lucide-react';

export default function Hero({ onNavigate, onOpenDemo }) {
  const heroHeadingRef = useRef(null);

  return (
    <section className="relative isolate pt-24 pb-12 sm:pt-32 sm:pb-20 md:pt-40 md:pb-28 overflow-hidden bg-[#070b14]">
      {/* Dark-Theme GradientASCII Horizon Background */}
      <div className="absolute inset-x-0 top-0 h-[520px] sm:h-[660px] md:h-[760px] z-0 pointer-events-none">
        <GradientASCII
          colors={['#070b14', '#1e1b4b', '#1d4ed8', '#38bdf8', '#22d3ee']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={17}
          density={0.58}
          glyphOpacity={0.36}
          gradientOpacity={0.54}
          glow={0.14}
          softness={0.78}
          scale={1.25}
          flow={0.4}
          speed={0.75}
          grain={0.03}
          mouseInteraction={true}
          scrambleRadius={0.11}
          clickEffect="wave"
          lightMode={false}
        />
        {/* Soft dark center vignette behind copy + smooth fade into #070b14 below */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 62% 48% at 50% 44%, rgba(7, 11, 20, 0.62) 0%, rgba(7, 11, 20, 0.25) 55%, rgba(7, 11, 20, 0) 100%)'
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#070b14] via-[#070b14]/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Announcement Badge */}
        <div className="flex justify-center mb-4 sm:mb-6">
          <div
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-700/80 shadow-lg hover:border-cyan-500/50 transition-colors cursor-pointer group"
            onClick={() => onNavigate('signup')}
          >
            <span className="flex h-2 w-2 rounded-full bg-cyan-400 animate-pulse shrink-0" />
            <span className="text-[11px] sm:text-xs font-semibold text-slate-200 sm:hidden">
              ManageO 3.0 Live — Pakistan POS
            </span>
            <span className="hidden sm:inline text-xs font-semibold text-slate-200">
              ManageO 3.0 is live — Built for Pakistan Retail, Beauty &amp; Dining
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-cyan-400 transition-transform group-hover:translate-x-0.5 shrink-0" />
          </div>
        </div>

        {/* Main Hero Typography */}
        <div className="text-center max-w-4xl mx-auto mb-8 sm:mb-10 md:mb-14">
          <h1
            ref={heroHeadingRef}
            className="text-[32px] sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] sm:leading-[1.08] mb-4 sm:mb-6"
          >
            <VariableProximity
              label="A POS ready for"
              fromFontVariationSettings="'wght' 700, 'opsz' 18"
              toFontVariationSettings="'wght' 950, 'opsz' 48"
              fromColor="#ffffff"
              toColor="#93c5fd"
              containerRef={heroHeadingRef}
              radius={170}
              falloff="gaussian"
              smoothing={0.35}
              scale={1.1}
              lift={0.04}
            />
            <span className="sm:hidden"> </span>
            <br className="hidden sm:inline" />
            <VariableProximity
              label="what you've got."
              fromFontVariationSettings="'wght' 700, 'opsz' 20"
              toFontVariationSettings="'wght' 1000, 'opsz' 48"
              fromColor="#22d3ee"
              toColor="#67e8f9"
              containerRef={heroHeadingRef}
              radius={170}
              falloff="gaussian"
              smoothing={0.35}
              scale={1.12}
              lift={0.05}
            />
          </h1>
          <p className="text-sm sm:text-xl lg:text-2xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto px-1 sm:px-0">
            The next-generation cloud point of sale that adapts to your industry.
            Ring up sales at lightning speed, audit multi-branch inventory in real time, and maximize profit margins.
          </p>

          {/* Action CTAs — compact proportional buttons on mobile, full-size on desktop */}
          <div className="flex flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 mt-6 sm:mt-10">
            <Magnet
              padding={60}
              magnetStrength={3}
              scale={1.04}
              tilt={3}
              onActiveChange={(active) => active && playHoverSound()}
              wrapperClassName="w-auto"
            >
              <GlareHover
                width="auto"
                height="auto"
                borderRadius="0.75rem"
                borderColor="transparent"
                glareColor="#ffffff"
                glareOpacity={0.42}
                variant="streak"
              >
                <button
                  data-no-sound="true"
                  onClick={() => {
                    playSuccessSound();
                    onNavigate('signup');
                  }}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-5 py-3 sm:px-8 sm:py-4 text-xs sm:text-base font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 active:scale-[0.98] rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-200"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </GlareHover>
            </Magnet>

            <Magnet
              padding={55}
              magnetStrength={3.2}
              scale={1.03}
              tilt={3}
              onActiveChange={(active) => active && playHoverSound()}
              wrapperClassName="w-auto"
            >
              <button
                onClick={onOpenDemo}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 sm:px-7 sm:py-4 text-xs sm:text-base font-bold text-slate-100 bg-slate-900/85 hover:bg-slate-800 border border-slate-700/80 active:scale-[0.98] rounded-xl shadow-lg shadow-black/25 transition-all duration-200"
              >
                <span className="flex h-2 w-2 sm:h-2.5 sm:w-2.5 rounded-full bg-emerald-400" />
                <span>Live Demo</span>
                <span className="hidden sm:inline">Interactive</span>
              </button>
            </Magnet>
          </div>

          {/* Trust Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-y-1.5 gap-x-4 sm:gap-x-6 mt-5 sm:mt-8 text-[11px] sm:text-sm text-slate-400 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
              <span>14-day free trial</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
              <span>No credit card</span>
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              <span>Instant approval &amp; setup</span>
            </div>
          </div>
        </div>

        {/* Hero Interactive Showcase Mockup */}
        <AnimatedContent
          trigger="mount"
          distance={36}
          duration={0.85}
          delay={0.12}
          scale={0.98}
          ease="power3.out"
          className="relative max-w-5xl mx-auto mt-6"
        >
          {/* Indigo-to-Cyan Frame Glow matching reference */}
          <div className="absolute -inset-2 bg-gradient-to-r from-indigo-600/35 via-blue-600/25 to-cyan-400/35 rounded-3xl blur-2xl -z-10" />

          {/* Device Showcase Container */}
          <div className="relative bg-slate-900/95 rounded-2xl sm:rounded-3xl p-2 sm:p-4 shadow-2xl border border-slate-800 overflow-hidden">
            {/* Top Device Bar */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800 text-xs text-slate-400 mb-2">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400 hidden sm:inline ml-2">
                  app.manageo-pos.com/retail/dashboard
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1 text-[11px] text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded-full font-mono">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  4 Branches Synced
                </span>
              </div>
            </div>

            {/* Dashboard Screenshot Preview with Interactive Overlay */}
            <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-slate-950 group">
              <img
                src={heroDashboardImg}
                alt="ManageO Point of Sale Dashboard"
                className="w-full h-auto object-cover rounded-xl sm:rounded-2xl transition-transform duration-500 group-hover:scale-[1.01]"
              />

              {/* Subtle Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />

              {/* Floating Pill Highlights (Desktop/Tablet only so mobile screenshot stays clean) */}
              <div className="hidden sm:flex absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-slate-900/90 backdrop-blur-md p-3 sm:p-4 rounded-xl border border-slate-700/80 text-white shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-gradient-to-br from-blue-500 to-cyan-400 text-white rounded-xl shadow-md">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-medium">Real-Time Store Performance</div>
                    <div className="text-sm sm:text-base font-bold text-white flex flex-wrap items-center gap-2">
                      <span>Multi-Branch Cloud &amp; Offline POS</span>
                      <span className="text-xs text-emerald-400 font-semibold bg-emerald-900/50 border border-emerald-700/40 px-2 py-0.5 rounded-md">
                        +25.27% Gross Margin
                      </span>
                    </div>
                  </div>
                </div>

                <Magnet padding={40} magnetStrength={3.5} scale={1.03} wrapperClassName="w-full sm:w-auto">
                  <button
                    onClick={onOpenDemo}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-cyan-50 rounded-lg transition-colors shadow-sm"
                  >
                    <span>Launch Live Fullscreen Demo</span>
                    <ArrowRight className="w-4 h-4 text-blue-600" />
                  </button>
                </Magnet>
              </div>
            </div>
          </div>
        </AnimatedContent>

        {/* Industry Switcher Strip — horizontal snap row on mobile, 3-col grid on desktop */}
        <AnimatedContent
          distance={30}
          duration={0.65}
          stagger={0.09}
          threshold={0.05}
          ease="power3.out"
          className="flex sm:grid sm:grid-cols-3 gap-3 sm:gap-4 max-w-5xl mx-auto mt-8 sm:mt-16 overflow-x-auto sm:overflow-visible snap-x pb-2 sm:pb-0 -mx-4 px-4 sm:mx-auto sm:px-0"
        >
          <SpotlightCard
            theme="dark"
            spotlightColor="#38bdf8"
            intensity={0.22}
            borderGlow={0.85}
            proximity={70}
            onMouseEnter={() => playHoverSound()}
            onClick={() => {
              const el = document.getElementById('industries');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="min-w-[235px] max-w-[260px] sm:max-w-none sm:min-w-0 shrink-0 snap-start flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-slate-900/85 border border-slate-800 hover:border-slate-700 shadow-lg transition-all cursor-pointer group"
          >
            <div className="p-2.5 sm:p-3 bg-blue-500/15 text-blue-400 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
              <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 flex items-center gap-1.5 sm:gap-2">
                <span>Shop &amp; Retail</span>
                <span className="text-[10px] bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold px-1.5 py-0.2 rounded">
                  Ready
                </span>
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 truncate">Clothing, jewelry, grocery marts</div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="dark"
            spotlightColor="#c084fc"
            intensity={0.22}
            borderGlow={0.85}
            proximity={70}
            onMouseEnter={() => playHoverSound()}
            onClick={() => {
              const el = document.getElementById('industries');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="min-w-[235px] max-w-[260px] sm:max-w-none sm:min-w-0 shrink-0 snap-start flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-slate-900/85 border border-slate-800 hover:border-slate-700 shadow-lg transition-all cursor-pointer group"
          >
            <div className="p-2.5 sm:p-3 bg-purple-500/15 text-purple-400 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-colors shrink-0">
              <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-purple-300 flex items-center gap-1.5 sm:gap-2">
                <span>Beauty &amp; Salon</span>
                <span className="text-[10px] bg-purple-500/15 text-purple-300 border border-purple-500/30 font-bold px-1.5 py-0.2 rounded">
                  Ready
                </span>
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 truncate">Appointments, commissions &amp; bridal</div>
            </div>
          </SpotlightCard>

          <SpotlightCard
            theme="dark"
            spotlightColor="#fbbf24"
            intensity={0.22}
            borderGlow={0.85}
            proximity={70}
            onMouseEnter={() => playHoverSound()}
            onClick={() => {
              const el = document.getElementById('industries');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="min-w-[235px] max-w-[260px] sm:max-w-none sm:min-w-0 shrink-0 snap-start flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-slate-900/85 border border-slate-800 hover:border-slate-700 shadow-lg transition-all cursor-pointer group"
          >
            <div className="p-2.5 sm:p-3 bg-amber-500/15 text-amber-400 rounded-xl group-hover:bg-amber-600 group-hover:text-white transition-colors shrink-0">
              <UtensilsCrossed className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold text-white group-hover:text-amber-300 flex items-center gap-1.5 sm:gap-2">
                <span>Restaurant &amp; Hotel</span>
                <span className="text-[10px] bg-amber-500/15 text-amber-300 border border-amber-500/30 font-bold px-1.5 py-0.2 rounded">
                  Beta
                </span>
              </div>
              <div className="text-[11px] sm:text-xs text-slate-400 truncate">Table map, KOT tickets &amp; rooms</div>
            </div>
          </SpotlightCard>
        </AnimatedContent>
      </div>
    </section>
  );
}
