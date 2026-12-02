import React, { useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import PosAuthBackground from '../components/PosAuthBackground';
import AuthHeader from '../components/AuthHeader';
import AnimatedContent from '../components/AnimatedContent';
import SpotlightCard from '../components/SpotlightCard';
import VariableProximity from '../components/VariableProximity';
import Magnet from '../components/Magnet';
import GlareHover from '../components/GlareHover';
import SquishSwitch from '../components/SquishSwitch';
import JellyRadio from '../components/JellyRadio';
import { playHoverSound, playSuccessSound, playToggleSound } from '../utils/soundEffects';
import {
  ShoppingBag,
  Sparkles,
  UtensilsCrossed,
  Check,
  ArrowRight,
  Lock,
  Store,
  User,
  Mail,
  Phone,
  CheckCircle2,
  Receipt,
  WifiOff,
  MessageSquare,
  Eye,
  EyeOff
} from 'lucide-react';

const MODULE_OPTIONS = [
  {
    id: 'retail',
    title: 'Shop & Retail',
    badge: 'Ready to Ship',
    subtitle: 'Boutiques, Jewelry, Grocery Marts, Electronics',
    icon: ShoppingBag,
    spotlight: '#2563eb',
    selectedCard: 'border-blue-600 bg-blue-50/75 shadow-sm',
    selectedIcon: 'bg-blue-600 text-white',
    badgeClass: 'bg-emerald-100 text-emerald-800',
    checkClass: 'bg-blue-600 text-white'
  },
  {
    id: 'beauty',
    title: 'Beauty & Salon',
    badge: 'Ready to Ship',
    subtitle: 'Parlors, Hair Salons, Spas & Barbershops',
    icon: Sparkles,
    spotlight: '#9333ea',
    selectedCard: 'border-purple-600 bg-purple-50/75 shadow-sm',
    selectedIcon: 'bg-purple-600 text-white',
    badgeClass: 'bg-purple-100 text-purple-800',
    checkClass: 'bg-purple-600 text-white'
  },
  {
    id: 'restaurant',
    title: 'Restaurant & Hotel',
    badge: 'In Dev (Beta)',
    subtitle: 'Dine-in, Cafes, Bakeries & Boutique Hotels',
    icon: UtensilsCrossed,
    spotlight: '#d97706',
    selectedCard: 'border-amber-600 bg-amber-50/75 shadow-sm',
    selectedIcon: 'bg-amber-600 text-white',
    badgeClass: 'bg-amber-100 text-amber-800',
    checkClass: 'bg-amber-600 text-white'
  }
];

export default function SignupPage({ onNavigate }) {
  const headingRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [category, setCategory] = useState('retail'); // 'retail' | 'beauty' | 'restaurant'
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    email: '',
    phone: '',
    password: '',
    city: 'Lahore',
    branchesCount: '1',
    agreed: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isApproved, setIsApproved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreed) return;
    playSuccessSound();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsApproved(true);
      playSuccessSound();
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }, 1000);
  };

  const getCategoryDetails = () => {
    switch (category) {
      case 'beauty':
        return {
          title: 'Beauty & Salon',
          status: 'Ready to Ship',
          icon: Sparkles,
          color: 'purple',
          features: [
            'Visual Appointment Calendar',
            'Stylist Commissions (15-20%)',
            'Bridal & Service Packages'
          ]
        };
      case 'restaurant':
        return {
          title: 'Restaurant & Hotel',
          status: 'Under Development (Beta)',
          icon: UtensilsCrossed,
          color: 'amber',
          features: [
            'Interactive Floor & Table Map',
            'Kitchen Order Ticket (KOT) Routing',
            'Room Billing Integration'
          ]
        };
      default:
        return {
          title: 'Shop & Retail',
          status: 'Ready to Ship',
          icon: ShoppingBag,
          color: 'blue',
          features: [
            'Multi-Branch Inventory Sync',
            'Rapid Barcode Scanning',
            'Customer Khata & WhatsApp Receipts'
          ]
        };
    }
  };

  const catDetails = getCategoryDetails();

  return (
    <div className="relative isolate min-h-screen flex flex-col justify-between py-4 sm:py-6 px-4 overflow-x-hidden">
      <PosAuthBackground />

      <AuthHeader
        onNavigate={onNavigate}
        promptText="Already registered?"
        actionLabel="Sign In"
        targetPage="login"
      />

      {/* Main Content Area in Modern Tablet Frame */}
      <main className="relative z-10 flex-1 max-w-6xl w-full mx-auto flex items-center justify-center my-4 sm:my-8">
        {isApproved ? (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-xl w-full mx-auto relative"
          >
            <div className="absolute -inset-1.5 bg-gradient-to-r from-emerald-500/20 via-blue-500/20 to-cyan-500/20 rounded-[32px] blur-xl -z-10" />
            <SpotlightCard
              theme="light"
              spotlightColor="#10b981"
              intensity={0.2}
              borderGlow={0.9}
              proximity={100}
              className="w-full bg-white/95 backdrop-blur-xl rounded-3xl p-8 sm:p-12 shadow-2xl border border-slate-200 text-center"
            >
              <motion.div
                initial={reduceMotion ? false : { scale: 0.6, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm"
              >
                <CheckCircle2 className="w-10 h-10" />
              </motion.div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Instant Authorization Confirmed
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-slate-950 mb-3">
                Welcome to ManageO, {formData.ownerName || 'Asad'}!
              </h2>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                Your business <strong>&ldquo;{formData.businessName || 'LINSOL Prime'}&rdquo;</strong> in{' '}
                <strong>{formData.city}</strong> has been configured for the{' '}
                <strong>{catDetails.title}</strong> module.
              </p>

              <div className="bg-slate-50/90 p-4 rounded-2xl border border-slate-200 mb-8 text-left space-y-2 text-xs">
                <div className="flex justify-between text-slate-500">
                  <span>Assigned Store ID:</span>
                  <span className="font-mono font-bold text-slate-900">MNG-PK-2026-9041</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Selected Module:</span>
                  <span className="font-bold text-blue-600">{catDetails.title}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Active Branches:</span>
                  <span className="font-bold text-slate-900">
                    {formData.branchesCount === '1'
                      ? '1 Branch'
                      : formData.branchesCount === '2-5'
                      ? '2–5 Branches'
                      : '6+ Branches'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Free Trial Access:</span>
                  <span className="font-bold text-emerald-600">14 Days Full Access (₨ 0 Charged)</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Offline Billing:</span>
                  <span className="font-bold text-slate-800">Enabled on all your devices</span>
                </div>
              </div>

              <Magnet
                padding={50}
                magnetStrength={3}
                scale={1.03}
                tilt={2.5}
                onActiveChange={(active) => active && playHoverSound()}
                wrapperClassName="w-full"
              >
                <GlareHover
                  width="100%"
                  height="auto"
                  borderRadius="0.75rem"
                  borderColor="transparent"
                  glareColor="#ffffff"
                  glareOpacity={0.42}
                  variant="streak"
                >
                  <button
                    type="button"
                    data-no-sound="true"
                    onClick={() => {
                      playSuccessSound();
                      onNavigate('dashboard');
                    }}
                    className="w-full py-4 text-sm sm:text-base font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                  >
                    <span>Launch Your POS Dashboard</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </GlareHover>
              </Magnet>
            </SpotlightCard>
          </motion.div>
        ) : (
          <AnimatedContent
            trigger="mount"
            distance={36}
            duration={0.8}
            scale={0.98}
            ease="power3.out"
            className="w-full relative"
          >
            {/* Subtle Ambient Frame Glow matching Hero */}
            <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600/20 via-cyan-500/15 to-indigo-600/20 rounded-[44px] blur-xl -z-10" />

            <div className="w-full bg-white/95 backdrop-blur-xl rounded-[32px] sm:rounded-[40px] shadow-2xl border border-slate-200/90 p-6 sm:p-10 lg:p-12 relative overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                {/* Left Column: Module Selection & Brand Graphics */}
                <div className="lg:col-span-5 space-y-6">
                  <div>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold uppercase tracking-wider">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                      2-Minute Setup
                    </span>
                    <h1
                      ref={headingRef}
                      className="text-2xl sm:text-4xl font-black text-slate-950 tracking-tight mt-3 leading-tight"
                    >
                      <VariableProximity
                        label="Start your ManageO trial"
                        fromFontVariationSettings="'wght' 750, 'opsz' 20"
                        toFontVariationSettings="'wght' 950, 'opsz' 48"
                        fromColor="#020617"
                        toColor="#1d4ed8"
                        containerRef={headingRef}
                        radius={160}
                        falloff="gaussian"
                        smoothing={0.35}
                        scale={1.08}
                        lift={0.03}
                      />{' '}
                      <VariableProximity
                        label="in Pakistan."
                        fromFontVariationSettings="'wght' 750, 'opsz' 20"
                        toFontVariationSettings="'wght' 1000, 'opsz' 48"
                        fromColor="#2563eb"
                        toColor="#0891b2"
                        containerRef={headingRef}
                        radius={160}
                        falloff="gaussian"
                        smoothing={0.35}
                        scale={1.1}
                        lift={0.04}
                      />
                    </h1>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                      Select your primary business module. Our platform automatically configures your stock workflows, registers, and receipts.
                    </p>
                  </div>

                  {/* 3 Interactive Spotlight Module Choice Cards */}
                  <div className="space-y-3">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      1. Choose Primary POS Module:
                    </div>

                    {MODULE_OPTIONS.map((mod) => {
                      const Icon = mod.icon;
                      const isSelected = category === mod.id;
                      return (
                        <SpotlightCard
                          key={mod.id}
                          theme="light"
                          spotlightColor={mod.spotlight}
                          intensity={isSelected ? 0.22 : 0.14}
                          borderGlow={isSelected ? 0.9 : 0.7}
                          proximity={80}
                          onMouseEnter={() => playHoverSound()}
                          onClick={() => {
                            if (category !== mod.id) {
                              playToggleSound(true);
                              setCategory(mod.id);
                            }
                          }}
                          className={`p-3.5 rounded-2xl border-2 cursor-pointer transition-all duration-200 ${
                            isSelected
                              ? mod.selectedCard
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <div
                                className={`p-2.5 rounded-xl transition-colors ${
                                  isSelected ? mod.selectedIcon : 'bg-slate-100 text-slate-600'
                                }`}
                              >
                                <Icon className="w-5 h-5" />
                              </div>
                              <div>
                                <div className="text-sm font-bold text-slate-900 flex flex-wrap items-center gap-2">
                                  <span>{mod.title}</span>
                                  <span
                                    className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${mod.badgeClass}`}
                                  >
                                    {mod.badge}
                                  </span>
                                </div>
                                <div className="text-xs text-slate-500">{mod.subtitle}</div>
                              </div>
                            </div>
                            {isSelected && (
                              <motion.span
                                initial={reduceMotion ? false : { scale: 0.4, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                                className={`w-5 h-5 rounded-full shrink-0 flex items-center justify-center ${mod.checkClass}`}
                              >
                                <Check className="w-3.5 h-3.5" />
                              </motion.span>
                            )}
                          </div>
                        </SpotlightCard>
                      );
                    })}
                  </div>

                  {/* Animated Included Trial Features Box */}
                  <SpotlightCard
                    theme="light"
                    spotlightColor="#2563eb"
                    intensity={0.14}
                    borderGlow={0.75}
                    proximity={80}
                    className="p-4 bg-slate-50/90 rounded-2xl border border-slate-200 space-y-2.5"
                  >
                    <div className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                      <Receipt className="w-4 h-4 text-blue-600" />
                      <span>Included in 14-Day Free Trial ({catDetails.title}):</span>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.ul
                        key={category}
                        initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduceMotion ? {} : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22 }}
                        className="text-xs text-slate-600 space-y-1.5 pl-1"
                      >
                        {catDetails.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-1.5">
                            <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </motion.ul>
                    </AnimatePresence>
                    <div className="pt-2 border-t border-slate-200 flex items-center gap-3 text-[11px] text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <WifiOff className="w-3 h-3 text-emerald-600" />
                        100% Offline
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 text-emerald-600" />
                        WhatsApp Invoices
                      </span>
                    </div>
                  </SpotlightCard>
                </div>

                {/* Right Column: Spotlight Account Creation Form */}
                <SpotlightCard
                  theme="light"
                  spotlightColor="#2563eb"
                  intensity={0.16}
                  borderGlow={0.85}
                  proximity={95}
                  onMouseEnter={() => playHoverSound()}
                  className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-lg"
                >
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                      2. Business &amp; Owner Credentials:
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Business / Store Name
                        </label>
                        <div className="relative">
                          <Store className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            value={formData.businessName}
                            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                            placeholder="e.g. LINSOL Fabrics"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Owner / Manager Full Name
                        </label>
                        <div className="relative">
                          <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            value={formData.ownerName}
                            onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                            placeholder="e.g. Asad Rao"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="owner@business.com"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          WhatsApp / Mobile Number
                        </label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            required
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="0300 1234567"
                            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          City in Pakistan
                        </label>
                        <select
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white cursor-pointer transition-all"
                        >
                          <option value="Lahore">Lahore</option>
                          <option value="Karachi">Karachi</option>
                          <option value="Islamabad">Islamabad</option>
                          <option value="Rawalpindi">Rawalpindi</option>
                          <option value="Faisalabad">Faisalabad</option>
                          <option value="Multan">Multan</option>
                          <option value="Peshawar">Peshawar</option>
                          <option value="Sialkot">Sialkot</option>
                          <option value="Gujranwala">Gujranwala</option>
                          <option value="Other">Other City</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Create Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            required
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="At least 8 characters"
                            className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                            className="p-1 text-slate-400 hover:text-slate-600 absolute right-3 top-1/2 -translate-y-1/2"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Branch Count Selector using JellyRadio */}
                    <div className="pt-1" data-no-sound="true">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Number of Branches / Counters
                      </label>
                      <div className="overflow-x-auto">
                        <JellyRadio
                          value={formData.branchesCount}
                          onChange={(val) => {
                            playToggleSound(true);
                            setFormData({ ...formData, branchesCount: val });
                          }}
                          items={[
                            { value: '1', label: '1 Branch' },
                            { value: '2-5', label: '2–5 Branches' },
                            { value: '6+', label: '6+ Enterprise' }
                          ]}
                          chipColor="#f1f5f9"
                          activeColor="#2563eb"
                          textColor="#475569"
                          activeTextColor="#ffffff"
                          size="sm"
                          gap={8}
                          radius={10}
                          swell={0.1}
                          barge={4}
                          ariaLabel="Number of Branches"
                        />
                      </div>
                    </div>

                    {/* Terms Agreement Toggle using SquishSwitch */}
                    <div className="pt-2 flex items-center justify-between gap-3 bg-slate-50/80 p-3 rounded-2xl border border-slate-200/80">
                      <span className="text-xs text-slate-600 font-medium">
                        I agree to the Terms of Service &amp; 14-day free trial conditions
                      </span>
                      <div data-no-sound="true" className="shrink-0">
                        <SquishSwitch
                          checked={formData.agreed}
                          onChange={(next) => {
                            playToggleSound(next);
                            setFormData({ ...formData, agreed: next });
                          }}
                          ariaLabel="Agree to Terms of Service"
                          trackColor="#cbd5e1"
                          trackOnColor="#2563eb"
                          thumbColor="#ffffff"
                          thumbOnColor="#ffffff"
                          width={52}
                          height={28}
                          radius={14}
                          stretch={38}
                        />
                      </div>
                    </div>

                    <div className="pt-2">
                      <Magnet
                        padding={55}
                        magnetStrength={3}
                        scale={1.03}
                        tilt={2.5}
                        onActiveChange={(active) => active && playHoverSound()}
                        wrapperClassName="w-full"
                      >
                        <GlareHover
                          width="100%"
                          height="auto"
                          borderRadius="0.75rem"
                          borderColor="transparent"
                          glareColor="#ffffff"
                          glareOpacity={0.42}
                          variant="streak"
                        >
                          <button
                            type="submit"
                            data-no-sound="true"
                            disabled={isSubmitting || !formData.agreed}
                            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-sm"
                          >
                            {isSubmitting ? (
                              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <>
                                <span>Activate 14-Day Free Account</span>
                                <ArrowRight className="w-4 h-4" />
                              </>
                            )}
                          </button>
                        </GlareHover>
                      </Magnet>
                    </div>

                    <div className="text-center text-[11px] text-slate-400 mt-2 font-medium">
                      No hardware purchase needed • Instant branch setup
                    </div>
                  </form>
                </SpotlightCard>
              </div>
            </div>
          </AnimatedContent>
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-xs text-slate-500 py-2">
        ManageO Point of Sale • Built for Pakistan Retail, Beauty &amp; Dining
      </footer>
    </div>
  );
}
