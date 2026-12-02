import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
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
  Lock,
  Mail,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  ShoppingBag,
  Fingerprint,
  WifiOff,
  MessageSquare,
  ShieldCheck
} from 'lucide-react';

export default function LoginPage({ onNavigate }) {
  const headingRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const [email, setEmail] = useState('asad.rao@linsol.com');
  const [password, setPassword] = useState('••••••••••••');
  const [branch, setBranch] = useState('All Authorized Branches');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const [loading, setLoading] = useState(false);
  const [touchIdActive, setTouchIdActive] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    playSuccessSound();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onNavigate('dashboard');
    }, 600);
  };

  const handleTouchIdLogin = () => {
    playSuccessSound();
    setTouchIdActive(true);
    setTimeout(() => {
      setTouchIdActive(false);
      onNavigate('dashboard');
    }, 800);
  };

  const handleQuickDemo = (role, demoEmail) => {
    playSuccessSound();
    setEmail(demoEmail);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onNavigate('dashboard');
    }, 500);
  };

  return (
    <div className="relative isolate min-h-screen bg-[#070b14] text-slate-100 flex flex-col justify-between py-4 sm:py-6 px-4 overflow-x-hidden">
      <PosAuthBackground />

      <AuthHeader
        onNavigate={onNavigate}
        promptText="Need an account?"
        actionLabel="Sign Up Free"
        targetPage="signup"
      />

      {/* Main Tablet-Like Frame */}
      <main className="relative z-10 flex-1 max-w-5xl w-full mx-auto flex items-center justify-center my-4 sm:my-8">
        <AnimatedContent
          trigger="mount"
          distance={36}
          duration={0.8}
          scale={0.98}
          ease="power3.out"
          className="w-full relative"
        >
          {/* Indigo-to-Cyan Ambient Frame Glow matching Hero showcase */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-600/30 via-blue-500/20 to-cyan-400/30 rounded-[44px] blur-2xl -z-10" />

          <div className="w-full bg-slate-900/90 backdrop-blur-xl rounded-2xl sm:rounded-[40px] shadow-2xl border border-slate-800/90 p-4 sm:p-10 lg:p-12 relative overflow-hidden">
            {/* Top subtle brand header inside tablet frame */}
            <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2
                  ref={headingRef}
                  className="text-xl sm:text-3xl font-black text-white tracking-tight"
                >
                  <VariableProximity
                    label="ManageO POS"
                    fromFontVariationSettings="'wght' 750, 'opsz' 18"
                    toFontVariationSettings="'wght' 950, 'opsz' 48"
                    fromColor="#ffffff"
                    toColor="#38bdf8"
                    containerRef={headingRef}
                    radius={150}
                    falloff="gaussian"
                    smoothing={0.35}
                    scale={1.08}
                    lift={0.03}
                  />
                </h2>
                <p className="text-[11px] sm:text-sm text-slate-400 font-medium mt-0.5">
                  Cloud &amp; Offline Business Operating System • Pakistan
                </p>
              </div>
              <div className="hidden sm:inline-flex items-center gap-1.5 self-start sm:self-auto px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[11px] font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>256-Bit Encrypted Terminal</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Left Column: Dark Spotlight Form Card */}
              <SpotlightCard
                theme="dark"
                spotlightColor="#38bdf8"
                intensity={0.22}
                borderGlow={0.85}
                proximity={90}
                onMouseEnter={() => playHoverSound()}
                className="lg:col-span-6 bg-slate-950/75 rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-slate-800 shadow-lg"
              >
                <div className="mb-5">
                  <h1 className="text-2xl font-black text-white">Login</h1>
                  <p className="text-xs text-slate-400 mt-1">
                    Access your counters, inventory, and Khata ledger
                  </p>
                </div>

                {/* Instant 1-Click Demo Logins with Magnet + GlareHover */}
                <div className="mb-5 p-3 bg-blue-950/45 rounded-2xl border border-blue-500/25">
                  <div className="text-[10px] font-bold text-cyan-300 uppercase tracking-wider mb-2.5 flex items-center justify-between">
                    <span>⚡ Instant Demo Access:</span>
                    <span className="text-[10px] text-cyan-400 font-bold">1-Click</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Magnet
                      padding={30}
                      magnetStrength={4}
                      scale={1.03}
                      onActiveChange={(active) => active && playHoverSound()}
                      wrapperClassName="w-full"
                    >
                      <GlareHover
                        width="100%"
                        height="auto"
                        borderRadius="0.75rem"
                        borderColor="transparent"
                        glareColor="#38bdf8"
                        glareOpacity={0.3}
                      >
                        <button
                          type="button"
                          data-no-sound="true"
                          onClick={() => handleQuickDemo('Retail', 'demo@manageo-pos.com')}
                          className="w-full py-2 px-2.5 bg-slate-900 hover:bg-blue-600 text-slate-100 rounded-xl text-[11px] font-bold border border-slate-700 hover:border-blue-500 transition-colors flex items-center gap-1.5 group text-left shadow-sm"
                        >
                          <ShoppingBag className="w-3.5 h-3.5 text-cyan-400 group-hover:text-white shrink-0" />
                          <span className="truncate">Retail (Demo User)</span>
                        </button>
                      </GlareHover>
                    </Magnet>

                    <Magnet
                      padding={30}
                      magnetStrength={4}
                      scale={1.03}
                      onActiveChange={(active) => active && playHoverSound()}
                      wrapperClassName="w-full"
                    >
                      <GlareHover
                        width="100%"
                        height="auto"
                        borderRadius="0.75rem"
                        borderColor="transparent"
                        glareColor="#c084fc"
                        glareOpacity={0.3}
                      >
                        <button
                          type="button"
                          data-no-sound="true"
                          onClick={() => handleQuickDemo('Salon', 'zainab@luxeglow.com')}
                          className="w-full py-2 px-2.5 bg-slate-900 hover:bg-purple-600 text-slate-100 rounded-xl text-[11px] font-bold border border-slate-700 hover:border-purple-500 transition-colors flex items-center gap-1.5 group text-left shadow-sm"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-purple-400 group-hover:text-white shrink-0" />
                          <span className="truncate">Salon (Zainab)</span>
                        </button>
                      </GlareHover>
                    </Magnet>
                  </div>
                </div>

                {/* Form */}
                <form onSubmit={handleLogin} className="space-y-3.5">
                  <div>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address / Cashier ID"
                        className="w-full pl-10 pr-4 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className="w-full pl-10 pr-10 py-2.5 bg-slate-900/90 border border-slate-700/80 rounded-xl text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="p-1 text-slate-400 hover:text-slate-200 absolute right-3 top-1/2 -translate-y-1/2"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Terminal Branch Selector using JellyRadio */}
                  <div className="pt-0.5" data-no-sound="true">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Terminal Access Scope
                    </div>
                    <div className="overflow-x-auto">
                      <JellyRadio
                        value={branch}
                        onChange={(val) => {
                          playToggleSound(true);
                          setBranch(val);
                        }}
                        items={[
                          { value: 'All Authorized Branches', label: 'All' },
                          { value: 'Counter 01 (Mall)', label: 'Counter 01' },
                          { value: 'Counter 02 (Main)', label: 'Counter 02' }
                        ]}
                        chipColor="#0f172a"
                        activeColor="#0ea5e9"
                        textColor="#cbd5e1"
                        activeTextColor="#ffffff"
                        size="sm"
                        gap={4}
                        radius={10}
                        swell={0.09}
                        barge={4}
                        ariaLabel="Terminal Access Scope"
                      />
                    </div>
                  </div>

                  {/* Keep me logged in toggle using SquishSwitch */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-slate-300 font-semibold">Keep me logged in</span>
                    <div data-no-sound="true">
                      <SquishSwitch
                        checked={keepLoggedIn}
                        onChange={(next) => {
                          playToggleSound(next);
                          setKeepLoggedIn(next);
                        }}
                        ariaLabel="Keep me logged in"
                        trackColor="#334155"
                        trackOnColor="#10b981"
                        thumbColor="#ffffff"
                        thumbOnColor="#ffffff"
                        width={54}
                        height={28}
                        radius={14}
                        stretch={38}
                      />
                    </div>
                  </div>

                  {/* Primary Log In Button with Magnet + GlareHover */}
                  <div className="pt-1">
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
                          type="submit"
                          data-no-sound="true"
                          disabled={loading}
                          className="w-full py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 active:scale-[0.98] rounded-xl shadow-lg shadow-cyan-500/25 transition-all flex items-center justify-center gap-2"
                        >
                          {loading ? (
                            <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>
                              <span>Log in</span>
                              <ArrowRight className="w-4 h-4" />
                            </>
                          )}
                        </button>
                      </GlareHover>
                    </Magnet>
                  </div>

                  {/* TouchID / Quick Biometric Button with Magnet */}
                  <div className="pt-2 text-center">
                    <Magnet
                      padding={36}
                      magnetStrength={3.5}
                      scale={1.05}
                      onActiveChange={(active) => active && playHoverSound()}
                    >
                      <button
                        type="button"
                        data-no-sound="true"
                        onClick={handleTouchIdLogin}
                        className="inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors p-2 rounded-xl group"
                      >
                        <motion.div
                          animate={
                            touchIdActive && !reduceMotion
                              ? { scale: [1, 1.14, 1.06], rotate: [0, -4, 4, 0] }
                              : { scale: 1 }
                          }
                          transition={{ duration: 0.45 }}
                          className={`w-12 h-12 rounded-2xl border-2 flex items-center justify-center transition-all ${
                            touchIdActive
                              ? 'border-emerald-400 bg-emerald-500/15 text-emerald-400 shadow-md shadow-emerald-500/20'
                              : 'border-cyan-500/35 group-hover:border-cyan-400 text-cyan-400 bg-slate-900/70 group-hover:bg-cyan-500/10'
                          }`}
                        >
                          <Fingerprint className="w-6 h-6 animate-pulse-subtle" />
                        </motion.div>
                        <span className="text-[11px] font-bold">
                          {touchIdActive ? 'Verifying Biometric...' : 'Login With TouchID / PIN'}
                        </span>
                      </button>
                    </Magnet>
                  </div>
                </form>
              </SpotlightCard>

              {/* Right Column: Dark Interactive POS Counter Showcase + Animated Receipt & Terminal SVGs */}
              <div className="hidden lg:flex lg:col-span-6 relative flex-col items-center justify-center">
                <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-cyan-500/15 rounded-full blur-3xl -z-10" />

                <div className="w-full max-w-md relative">
                  {/* Micro Animated Dark Thermal Receipt Slip */}
                  <motion.div
                    animate={reduceMotion ? {} : { y: [0, -8, 0] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                    whileHover={reduceMotion ? {} : { scale: 1.04, y: -10 }}
                    className="hidden sm:block absolute -top-5 -left-2 sm:-left-6 z-20 bg-slate-900/95 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl border border-slate-700 text-[11px] font-mono max-w-[205px] cursor-default"
                  >
                    <div className="flex items-center justify-between pb-1.5 border-b border-dashed border-slate-700 font-bold text-slate-200">
                      <span className="font-sans font-black text-cyan-400">ManageO POS</span>
                      <span className="text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.5 rounded font-sans font-bold">
                        PAID
                      </span>
                    </div>
                    <div className="py-1.5 text-slate-300 space-y-0.5 text-[10px]">
                      <div className="text-slate-400">INV: #1084 • {branch === 'All Authorized Branches' ? 'Branch 01' : branch}</div>
                      <div className="flex justify-between">
                        <span>Lawn Kurti</span>
                        <span className="font-bold text-white">₨ 4,500</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Silk Scarf</span>
                        <span className="font-bold text-white">₨ 1,200</span>
                      </div>
                    </div>
                    <div className="pt-1.5 border-t border-dashed border-slate-700 flex justify-between font-bold text-white">
                      <span>Total (Cash):</span>
                      <span className="text-cyan-400">₨ 5,700</span>
                    </div>
                  </motion.div>

                  {/* Dark Spotlight Showcase Card */}
                  <SpotlightCard
                    theme="dark"
                    spotlightColor="#22d3ee"
                    intensity={0.22}
                    borderGlow={0.85}
                    proximity={95}
                    onMouseEnter={() => playHoverSound()}
                    className="bg-gradient-to-b from-slate-900/95 to-slate-950 rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl flex flex-col items-center text-center"
                  >
                    {/* Crisp Animated POS Terminal & Cashier Vector SVG */}
                    <div className="relative mb-4">
                      <motion.div
                        whileHover={reduceMotion ? {} : { scale: 1.06, rotate: -2 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                        className="w-28 h-28 rounded-3xl bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 p-3 shadow-xl shadow-cyan-500/25 flex items-center justify-center"
                      >
                        <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                          <rect x="12" y="10" width="56" height="36" rx="6" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" />
                          <rect x="18" y="16" width="28" height="10" rx="2.5" fill="#1e293b" />
                          <path d="M22 21h18" stroke="#38bdf8" strokeWidth="2.5" strokeLinecap="round" />
                          <circle cx="57" cy="21" r="4" fill="#34d399" />
                          <path d="M18 33h44" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
                          <path d="M18 39h26" stroke="#60a5fa" strokeWidth="2" strokeLinecap="round" />
                          <path d="M34 46v8h12v-8" fill="#e0f2fe" />
                          <rect x="16" y="54" width="48" height="14" rx="4" fill="#0f172a" stroke="#bae6fd" strokeWidth="2" />
                          <rect x="33" y="59" width="14" height="3.5" rx="1.75" fill="#38bdf8" />
                        </svg>
                      </motion.div>
                      <span className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-xs text-white font-bold shadow-md">
                        <ShieldCheck className="w-4 h-4" />
                      </span>
                    </div>

                    <div className="font-extrabold text-white text-base">
                      Counter Ready • Live Terminal
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      100% Offline Capability • Multi-Branch Sync
                    </div>

                    {/* Counter Screen Mockup */}
                    <div className="w-full bg-slate-950 text-white rounded-2xl p-4 mt-5 shadow-inner border border-slate-800 text-left font-mono text-xs">
                      <div className="flex items-center justify-between text-[10px] text-slate-400 pb-2 border-b border-slate-800">
                        <span className="flex items-center gap-1.5 font-sans font-bold text-slate-200">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                          {branch === 'All Authorized Branches' ? 'Counter 01 Active' : `${branch} Active`}
                        </span>
                        <span className="text-emerald-400 font-sans font-bold">₨ 3.34M Sales</span>
                      </div>
                      <div className="pt-2.5 text-[11px] text-slate-300 font-sans flex items-center justify-between">
                        <span>Offline Sync Status:</span>
                        <span className="text-emerald-400 font-bold">Zero Queued Orders</span>
                      </div>
                    </div>

                    {/* Trust Pill Tags */}
                    <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[10px] font-bold text-slate-300">
                      <span className="px-2.5 py-1 bg-slate-900 rounded-full border border-slate-700 flex items-center gap-1">
                        <WifiOff className="w-3 h-3 text-emerald-400" />
                        <span>Works Without Internet</span>
                      </span>
                      <span className="px-2.5 py-1 bg-slate-900 rounded-full border border-slate-700 flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 text-emerald-400" />
                        <span>WhatsApp Receipts</span>
                      </span>
                    </div>
                  </SpotlightCard>
                </div>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center text-xs text-slate-500 py-2">
        ManageO Point of Sale • Built for Pakistan Retail, Beauty &amp; Dining
      </footer>
    </div>
  );
}
