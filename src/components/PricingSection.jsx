import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/mockData';
import AnimatedContent from './AnimatedContent';
import SpotlightCard from './SpotlightCard';
import SquishSwitch from './SquishSwitch';
import Magnet from './Magnet';
import GlareHover from './GlareHover';
import { playHoverSound, playSuccessSound, playToggleSound } from '../utils/soundEffects';
import { Check, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export default function PricingSection({ onNavigate }) {
  const [billingCycle, setBillingCycle] = useState('yearly'); // 'monthly' | 'yearly'

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#0b1120] border-b border-slate-800/80 scroll-mt-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-bold uppercase tracking-wider mb-3">
            Pakistan Market Pricing (PKR)
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Transparent pricing in PKR. <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              Zero hidden transaction fees.
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Fair, predictable subscription plans tailored for Pakistani businesses. Start with a full-featured 14-day free trial.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-white' : 'text-slate-400'}`}>
              Monthly Billing
            </span>

            <div data-no-sound="true">
              <SquishSwitch
                checked={billingCycle === 'yearly'}
                onChange={(isYearly) => {
                  playToggleSound(isYearly);
                  setBillingCycle(isYearly ? 'yearly' : 'monthly');
                }}
                ariaLabel="Toggle billing cycle"
                trackColor="#334155"
                trackOnColor="#0ea5e9"
                thumbColor="#ffffff"
                thumbOnColor="#ffffff"
                width={62}
                height={32}
                radius={16}
                stretch={38}
              />
            </div>

            <span className={`text-sm font-bold flex items-center gap-1.5 ${billingCycle === 'yearly' ? 'text-white' : 'text-slate-400'}`}>
              <span>Annual Billing</span>
              <span className="px-2 py-0.5 text-[10px] font-extrabold uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 rounded-full">
                Save 20%
              </span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <AnimatedContent
          distance={42}
          duration={0.7}
          stagger={0.1}
          threshold={0.08}
          ease="power3.out"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch mb-14"
        >
          {PRICING_PLANS.map((plan, idx) => {
            const price = billingCycle === 'yearly' ? plan.priceYearly : plan.priceMonthly;
            const periodText = billingCycle === 'yearly' ? plan.periodYearly : plan.periodMonthly;

            return (
              <div
                key={idx}
                className={`relative flex flex-col ${
                  plan.highlighted ? 'scale-100 md:scale-[1.03] z-10' : ''
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-lg shadow-cyan-500/25 flex items-center gap-1.5 whitespace-nowrap">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Popular in Pakistan</span>
                  </div>
                )}

                <SpotlightCard
                  theme="dark"
                  spotlightColor={plan.highlighted ? '#38bdf8' : '#64748b'}
                  intensity={plan.highlighted ? 0.25 : 0.16}
                  borderGlow={plan.highlighted ? 0.92 : 0.7}
                  proximity={90}
                  onMouseEnter={() => playHoverSound()}
                  className={`h-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-slate-900 border-2 border-cyan-500/70 shadow-2xl shadow-cyan-500/10'
                      : 'bg-slate-900/80 border border-slate-800 shadow-lg hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 bg-slate-800 text-slate-300 border border-slate-700 rounded-md">
                        {plan.badge}
                      </span>
                    </div>

                    <p className="text-xs text-slate-400 mb-6 leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="flex items-baseline gap-1.5 mb-2">
                      <span className="text-xs font-extrabold text-slate-400">₨</span>
                      <span className="text-4xl sm:text-5xl font-black text-white">
                        {price}
                      </span>
                      <span className="text-xs text-slate-400 font-semibold">/ month</span>
                    </div>

                    <div className="text-[11px] text-cyan-400 font-medium mb-6">
                      {periodText}
                    </div>

                    <div className="pt-6 border-t border-slate-800">
                      <div className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">
                        Included Capabilities:
                      </div>
                      <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300">
                        {plan.features.map((f, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-8">
                    <Magnet padding={35} magnetStrength={3.5} scale={1.02} wrapperClassName="w-full">
                      {plan.highlighted ? (
                        <GlareHover
                          width="100%"
                          height="auto"
                          borderRadius="0.75rem"
                          borderColor="transparent"
                          glareColor="#ffffff"
                          glareOpacity={0.35}
                        >
                          <button
                            data-no-sound="true"
                            onClick={() => {
                              playSuccessSound();
                              onNavigate('signup');
                            }}
                            className="w-full py-3.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white shadow-lg shadow-cyan-500/20 active:scale-[0.98]"
                          >
                            <span>{plan.cta}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </GlareHover>
                      ) : (
                        <button
                          onClick={() => onNavigate('signup')}
                          className="w-full py-3.5 px-4 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 active:scale-[0.98]"
                        >
                          <span>{plan.cta}</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                    </Magnet>
                    <p className="text-[11px] text-center text-slate-500 mt-2 font-medium">
                      14-day free access • No credit card required
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </AnimatedContent>

        {/* Local Pakistan Payment Methods Banner */}
        <div className="max-w-4xl mx-auto p-6 bg-slate-900/90 rounded-2xl border border-slate-800 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="space-y-1">
            <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-center sm:justify-start gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Pakistani Payment Methods Supported</span>
            </div>
            <p className="text-xs text-slate-400">
              Pay conveniently in PKR via direct Bank Transfer, Raast ID, JazzCash, Easypaisa, or Visa / Mastercard.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold text-slate-200">
            <span className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">Raast ID</span>
            <span className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">Bank Transfer</span>
            <span className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">JazzCash</span>
            <span className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">Easypaisa</span>
            <span className="px-3 py-1 bg-slate-950 rounded-lg border border-slate-800">Visa / MC</span>
          </div>
        </div>
      </div>
    </section>
  );
}
