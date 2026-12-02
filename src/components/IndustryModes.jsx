import React, { useState, useEffect } from 'react';
import { INDUSTRY_CATEGORIES } from '../data/mockData';
import AnimatedContent from './AnimatedContent';
import SpotlightCard from './SpotlightCard';
import Magnet from './Magnet';
import JellyRadio from './JellyRadio';
import { playHoverSound, playSuccessSound, playToggleSound } from '../utils/soundEffects';
import {
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  ArrowRight,
  Barcode,
  Check,
  MessageSquare,
  Receipt
} from 'lucide-react';

export default function IndustryModes({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('retail');
  const [scannedFeedback, setScannedFeedback] = useState(false);
  const [whatsappSent, setWhatsappSent] = useState(false);

  const currentCategory = INDUSTRY_CATEGORIES.find(c => c.id === activeTab) || INDUSTRY_CATEGORIES[0];

  useEffect(() => {
    const handleModuleEvent = (e) => {
      if (e.detail && INDUSTRY_CATEGORIES.some((c) => c.id === e.detail)) {
        setActiveTab(e.detail);
      }
    };
    window.addEventListener('manageo:select-module', handleModuleEvent);
    return () => window.removeEventListener('manageo:select-module', handleModuleEvent);
  }, []);

  const handleSimulateScan = () => {
    playSuccessSound();
    setScannedFeedback(true);
    setTimeout(() => setScannedFeedback(false), 1400);
  };

  const handleSendWhatsapp = () => {
    playSuccessSound();
    setWhatsappSent(true);
    setTimeout(() => setWhatsappSent(false), 2000);
  };

  return (
    <section id="industries" className="py-12 sm:py-20 md:py-28 bg-[#0b1120] border-y border-slate-800/80 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-700/80 text-slate-200 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            3 Specialized Core Modules
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Tailored for Pakistan’s Markets. <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              Built for how you do business.
            </span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-400">
            One unified platform with dedicated workflows for retail shops, salons &amp; parlors, and restaurants.
          </p>
        </div>

        {/* Mobile Compact Segmented Switcher (Zero Clipping) */}
        <div className="sm:hidden grid grid-cols-3 gap-1.5 mb-6 bg-slate-900/90 p-1.5 rounded-2xl border border-slate-800" data-no-sound="true">
          {[
            { id: 'retail', label: 'Retail', Icon: ShoppingBag },
            { id: 'beauty', label: 'Salon', Icon: Sparkles },
            { id: 'restaurant', label: 'Dining', Icon: UtensilsCrossed }
          ].map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => {
                  playToggleSound(true);
                  setActiveTab(id);
                }}
                className={`py-2.5 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  active
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-md shadow-cyan-500/20'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Desktop 3 Main Module Tabs with JellyRadio */}
        <div className="hidden sm:flex justify-center mb-10 overflow-x-auto" data-no-sound="true">
          <div className="inline-flex bg-slate-900/90 rounded-2xl border border-slate-800 p-1">
            <JellyRadio
              value={activeTab}
              onChange={(val) => {
                playToggleSound(true);
                setActiveTab(val);
              }}
              items={INDUSTRY_CATEGORIES.map((cat) => {
                const IconComponent =
                  cat.id === 'retail' ? ShoppingBag : cat.id === 'beauty' ? Sparkles : UtensilsCrossed;
                return {
                  value: cat.id,
                  label: `${cat.title} (${cat.status === 'ready' ? 'Ready' : 'Beta'})`,
                  icon: <IconComponent className="w-4 h-4" />
                };
              })}
              chipColor="#0f172a"
              activeColor="#0ea5e9"
              textColor="#cbd5e1"
              activeTextColor="#ffffff"
              size="lg"
              gap={10}
              radius={14}
              swell={0.12}
              barge={6}
              ariaLabel="Business Module Switcher"
            />
          </div>
        </div>

        {/* Tab Content Showcase Card */}
        <AnimatedContent
          distance={44}
          duration={0.75}
          ease="power3.out"
          threshold={0.08}
          className="bg-slate-900/75 rounded-2xl sm:rounded-3xl p-4 sm:p-10 lg:p-12 border border-slate-800 shadow-2xl relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-center">
            {/* Left Column: Details, Target Pakistan Shops & Features */}
            <div className="lg:col-span-6 space-y-4 sm:space-y-6">
              {/* Status Header Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider border ${
                    currentCategory.status === 'ready'
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      currentCategory.status === 'ready' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'
                    }`}
                  />
                  {currentCategory.statusLabel}
                </span>
                <span className="hidden sm:inline text-xs font-semibold text-slate-400">
                  {currentCategory.tagline}
                </span>
              </div>

              <h3 className="text-xl sm:text-4xl font-extrabold text-white leading-tight">
                {currentCategory.title} Module
              </h3>

              <p className="text-xs sm:text-base text-slate-300 leading-relaxed">
                {currentCategory.description}
              </p>

              {/* Where It Works in Pakistan (Trimmed to 4 concise pills on mobile) */}
              <div>
                <div className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Built For Pakistan Businesses:
                </div>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {currentCategory.shopTypes.map((type, i) => (
                    <span
                      key={i}
                      className={`${i >= 4 ? 'hidden sm:flex' : 'flex'} px-2.5 sm:px-3 py-1 sm:py-1.5 bg-slate-950/80 text-slate-200 text-[11px] sm:text-xs font-semibold rounded-lg border border-slate-800 shadow-xs items-center gap-1.5`}
                    >
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-cyan-400 shrink-0" />
                      <span>{type}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Feature Highlights Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                {currentCategory.features.map((feature, idx) => (
                  <SpotlightCard
                    key={idx}
                    theme="dark"
                    spotlightColor="#38bdf8"
                    intensity={0.2}
                    borderGlow={0.8}
                    proximity={60}
                    onMouseEnter={() => playHoverSound()}
                    className={`${idx >= 2 ? 'hidden sm:block' : ''} bg-slate-950/70 p-3 sm:p-3.5 rounded-xl border border-slate-800 shadow-xs`}
                  >
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white mb-0.5 sm:mb-1">
                      <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{feature.title}</span>
                    </div>
                    <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed pl-5 line-clamp-2 sm:line-clamp-none">
                      {feature.desc}
                    </p>
                  </SpotlightCard>
                ))}
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3 pt-3 sm:pt-4 border-t border-slate-800">
                {currentCategory.stats.map((st, idx) => (
                  <div key={idx}>
                    <div className="text-base sm:text-2xl font-black text-white">{st.value}</div>
                    <div className="text-[10px] sm:text-xs text-slate-400 font-medium leading-tight mt-0.5">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-1 sm:pt-2 flex justify-start">
                <Magnet padding={45} magnetStrength={3.5} scale={1.03}>
                  <button
                    onClick={() => onNavigate('signup')}
                    className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 rounded-xl shadow-lg shadow-cyan-500/20 transition-all active:scale-[0.98]"
                  >
                    <span>
                      {currentCategory.status === 'ready'
                        ? `Start Free ${currentCategory.title} Trial`
                        : 'Join Restaurant Waitlist'}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </button>
                </Magnet>
              </div>
            </div>

            {/* Right Column: Dynamic Interactive Micro-Terminal Simulator */}
            <div className="lg:col-span-6">
              <div className="bg-slate-950 rounded-2xl p-4 sm:p-6 shadow-2xl border border-slate-800 relative">
                {/* Floating Micro-Badge (hidden on narrow mobile to save space) */}
                <div className="hidden sm:flex absolute -top-3.5 right-6 px-3 py-1 bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-[11px] font-bold uppercase tracking-wider rounded-full shadow-md items-center gap-1.5 animate-float">
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Interactive Live Preview</span>
                </div>

                {/* Header Simulator Bar */}
                <div className="flex items-center justify-between pb-3.5 border-b border-slate-800 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div
                      className={`p-2.5 rounded-xl text-white ${
                        activeTab === 'retail'
                          ? 'bg-blue-600'
                          : activeTab === 'beauty'
                          ? 'bg-purple-600'
                          : 'bg-amber-500'
                      }`}
                    >
                      {activeTab === 'retail' && <ShoppingBag className="w-5 h-5" />}
                      {activeTab === 'beauty' && <Sparkles className="w-5 h-5" />}
                      {activeTab === 'restaurant' && <UtensilsCrossed className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">
                        {activeTab === 'retail' && 'ManageO Retail Register'}
                        {activeTab === 'beauty' && 'ManageO Salon & Chair Terminal'}
                        {activeTab === 'restaurant' && 'ManageO Table & KOT Dispatch'}
                      </div>
                      <div className="text-[11px] text-slate-400">Offline Ready • Counter 01 (Pakistan)</div>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 text-xs font-semibold text-emerald-300 bg-emerald-500/15 rounded-full border border-emerald-500/30 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>

                {/* 1. RETAIL SIMULATOR */}
                {activeTab === 'retail' && (
                  <div className="space-y-3.5 animate-fade-in">
                    {/* Simulated barcode scanner bar */}
                    <div className="flex items-center gap-2 p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono">
                      <Barcode className="w-4 h-4 text-cyan-400" />
                      <span className="text-slate-200 font-semibold">SKU: 890102934812</span>
                      <button
                        onClick={handleSimulateScan}
                        className="ml-auto text-[11px] bg-blue-500/20 hover:bg-blue-500/30 text-cyan-300 border border-blue-500/30 px-2.5 py-1 rounded-md font-sans font-bold transition-colors"
                      >
                        {scannedFeedback ? '✓ Scanned!' : 'Click to Scan Barcode'}
                      </button>
                    </div>

                    {/* Basket items */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider">
                        <span>Cart Items (2)</span>
                        <span className="text-cyan-400 font-semibold">Tax: FBR Included</span>
                      </div>

                      <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-white">Embroidered Lawn 3-Piece Suite</div>
                          <div className="text-[11px] text-slate-400">Qty: 1 • Size: M • In Stock: 42 pcs</div>
                        </div>
                        <div className="text-sm font-extrabold text-white">₨ 4,850</div>
                      </div>

                      <div className="p-3 bg-slate-900/90 rounded-xl border border-slate-800 flex items-center justify-between">
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-white">Pure Silk Chiffon Dupatta</div>
                          <div className="text-[11px] text-slate-400">Qty: 1 • Navy Blue • In Stock: 18 pcs</div>
                        </div>
                        <div className="text-sm font-extrabold text-white">₨ 1,650</div>
                      </div>
                    </div>

                    {/* Total & Khata Option */}
                    <div className="p-3 bg-blue-950/60 rounded-xl border border-blue-500/30 flex items-center justify-between">
                      <div>
                        <div className="text-xs text-cyan-300 font-bold">Total Bill: ₨ 6,500.00</div>
                        <div className="text-[11px] text-slate-400">Customer: Tariq Mahmood (VIP Khata)</div>
                      </div>
                      <span className="text-xs bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-bold px-2 py-0.5 rounded">
                        Cash / Raast
                      </span>
                    </div>

                    {/* WhatsApp Invoice Action */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={handleSendWhatsapp}
                        className="py-2.5 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{whatsappSent ? '✓ Sent to WhatsApp!' : 'Send WhatsApp Receipt'}</span>
                      </button>

                      <div className="py-2.5 px-3 bg-slate-800 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5">
                        <Receipt className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Print Thermal Receipt</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. BEAUTY & SALON SIMULATOR */}
                {activeTab === 'beauty' && (
                  <div className="space-y-3.5 animate-fade-in">
                    {/* Active Appointment Card */}
                    <div className="p-3 bg-purple-950/50 rounded-xl border border-purple-500/30 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-purple-600 text-white flex items-center justify-center text-xs font-bold">
                          SK
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-white">Sana Khan (Bridal Package)</div>
                          <div className="text-[11px] text-slate-400">Stylist: Ayesha Noor • Chair #02</div>
                        </div>
                      </div>
                      <span className="text-[11px] bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold px-2 py-0.5 rounded-full">
                        In Service (3:00 PM)
                      </span>
                    </div>

                    {/* Treatment Breakdown */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Services Performed</div>

                      <div className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">Bridal HD Glam Makeup + Lashes</span>
                        <span className="font-bold text-white">₨ 18,000</span>
                      </div>

                      <div className="p-2.5 bg-slate-900/90 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-200">Hydra-Facial Glow Treatment</span>
                        <span className="font-bold text-white">₨ 6,500</span>
                      </div>
                    </div>

                    {/* Stylist Commission Box */}
                    <div className="p-3 bg-slate-900 border border-slate-800 text-white rounded-xl space-y-1.5 text-xs">
                      <div className="flex justify-between font-medium text-slate-300">
                        <span>Total Service Value:</span>
                        <span className="font-bold text-white">₨ 24,500.00</span>
                      </div>
                      <div className="flex justify-between text-purple-300">
                        <span>Ayesha Noor Stylist Commission (18%):</span>
                        <span className="font-bold text-purple-300">₨ 4,410.00</span>
                      </div>
                      <div className="flex justify-between text-emerald-400 font-bold pt-1 border-t border-slate-800">
                        <span>Salon Net Revenue:</span>
                        <span>₨ 20,090.00</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => onNavigate('signup')}
                        className="py-2.5 px-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold text-center transition-colors"
                      >
                        Book Appointment
                      </button>
                      <button
                        onClick={handleSendWhatsapp}
                        className="py-2.5 px-3 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-xl text-xs font-bold text-center transition-colors"
                      >
                        {whatsappSent ? '✓ Sent SMS/WA' : 'WhatsApp Client Note'}
                      </button>
                    </div>
                  </div>
                )}

                {/* 3. RESTAURANT & HOTEL SIMULATOR */}
                {activeTab === 'restaurant' && (
                  <div className="space-y-3.5 animate-fade-in">
                    {/* Beta Banner */}
                    <div className="p-2.5 bg-amber-950/50 rounded-xl border border-amber-500/30 flex items-center justify-between text-xs text-amber-200 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                        Under Active Development (Early Beta Preview)
                      </span>
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-bold uppercase">
                        Q1 2027
                      </span>
                    </div>

                    {/* Interactive Table Layout Preview */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Floor &amp; Table Status</div>

                      <div className="grid grid-cols-3 gap-2">
                        <div className="p-2.5 bg-emerald-950/50 border border-emerald-500/30 rounded-xl text-center">
                          <div className="text-xs font-extrabold text-emerald-300">Table T-01</div>
                          <div className="text-[10px] text-emerald-400 font-semibold">Available</div>
                        </div>

                        <div className="p-2.5 bg-blue-950/50 border border-blue-500/30 rounded-xl text-center">
                          <div className="text-xs font-extrabold text-blue-300">Table T-04</div>
                          <div className="text-[10px] text-cyan-400 font-semibold">KOT In Kitchen</div>
                        </div>

                        <div className="p-2.5 bg-purple-950/50 border border-purple-500/30 rounded-xl text-center">
                          <div className="text-xs font-extrabold text-purple-300">Room 302</div>
                          <div className="text-[10px] text-purple-400 font-semibold">Folio Billing</div>
                        </div>
                      </div>
                    </div>

                    {/* KOT Preview */}
                    <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-xs font-mono space-y-1">
                      <div className="flex justify-between font-bold text-white">
                        <span>KOT #42 • Table T-04</span>
                        <span className="text-cyan-400 font-sans">Kitchen Routing</span>
                      </div>
                      <div className="text-slate-300">1x Dum Pukht Mutton Karahi [Mild Spice]</div>
                      <div className="text-slate-300">4x Roghani Naan • 2x Mint Margaritas</div>
                      <div className="text-[11px] text-slate-500 font-sans">Sent to Kitchen Screen: 2 mins ago</div>
                    </div>

                    <div className="pt-1">
                      <button
                        onClick={() => onNavigate('signup')}
                        className="w-full py-2.5 px-3 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-bold text-center transition-colors flex items-center justify-center gap-1.5"
                      >
                        <span>Join Restaurant &amp; Hotel Waitlist</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
