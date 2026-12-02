import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import AnimatedContent from './AnimatedContent';
import SpotlightCard from './SpotlightCard';
import { playHoverSound, playToggleSound } from '../utils/soundEffects';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="py-12 sm:py-20 md:py-28 bg-[#070b14] border-b border-slate-800/80 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
            Real Customer Stories
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Trusted by modern leaders <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              across 3 major industries.
            </span>
          </h2>
          <p className="mt-2.5 sm:mt-4 text-xs sm:text-lg text-slate-400">
            From retail outlets managing multi-branch stocks to busy weekend salons and bistros.
          </p>
        </div>

        {/* Mobile Contained Story Switcher (< md only — zero horizontal overflow) */}
        <div className="md:hidden space-y-3">
          <div className="grid grid-cols-3 gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
            {TESTIMONIALS.map((t, idx) => {
              const shortTag = t.category.split(' ')[0];
              const firstName = t.author.split(' ')[0];
              const isActive = activeIndex === idx;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    playToggleSound(true);
                    setActiveIndex(idx);
                  }}
                  className={`py-2 px-2 rounded-lg text-[11px] font-bold transition-all truncate ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {shortTag} • {firstName}
                </button>
              );
            })}
          </div>

          <SpotlightCard
            theme="dark"
            spotlightColor="#38bdf8"
            intensity={0.18}
            borderGlow={0.8}
            proximity={80}
            className="w-full bg-slate-900/85 rounded-2xl p-4 border border-slate-800 shadow-lg space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-slate-800/90 border border-slate-700 rounded-md text-slate-200">
                {current.category}
              </span>

              <div className="flex gap-0.5 text-amber-400">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
            </div>

            <p className="text-slate-200 text-xs leading-relaxed italic whitespace-normal break-words">
              &ldquo;{current.quote}&rdquo;
            </p>

            <div className="pt-3 border-t border-slate-800 flex items-center gap-2.5">
              <img
                src={current.image}
                alt={current.author}
                className="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0"
              />
              <div className="min-w-0">
                <div className="text-xs font-bold text-white flex items-center gap-1">
                  <span className="truncate">{current.author}</span>
                  <CheckCircle2 className="w-3 h-3 text-cyan-400 shrink-0" />
                </div>
                <div className="text-[11px] text-slate-400 truncate">{current.company}</div>
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Desktop 3-Column Grid (unchanged on md+) */}
        <AnimatedContent
          distance={38}
          duration={0.7}
          stagger={0.1}
          threshold={0.08}
          ease="power3.out"
          className="hidden md:grid md:grid-cols-3 gap-8"
        >
          {TESTIMONIALS.map((t, idx) => (
            <SpotlightCard
              key={idx}
              theme="dark"
              spotlightColor="#38bdf8"
              intensity={0.18}
              borderGlow={0.8}
              proximity={80}
              onMouseEnter={() => playHoverSound()}
              className="bg-slate-900/80 rounded-3xl p-8 border border-slate-800 shadow-lg flex flex-col justify-between hover:border-slate-700 transition-all relative"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-slate-800/90 border border-slate-700 rounded-lg text-slate-200">
                    {t.category}
                  </span>

                  <div className="flex gap-1 text-amber-400">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <Quote className="w-8 h-8 text-cyan-500/30 mb-3" />

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.author}
                  className="w-11 h-11 rounded-full object-cover border border-slate-700 shadow-xs"
                />
                <div>
                  <div className="text-sm font-bold text-white flex items-center gap-1.5">
                    <span>{t.author}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" />
                  </div>
                  <div className="text-xs text-slate-400">{t.title}</div>
                  <div className="text-xs font-semibold text-cyan-400">{t.company}</div>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
