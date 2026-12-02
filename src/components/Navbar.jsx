import React, { useState, useEffect, useRef } from 'react';
import Logo from './Logo';
import Magnet from './Magnet';
import JellyRadio from './JellyRadio';
import SpotlightCard from './SpotlightCard';
import { isSoundEnabled, toggleSound, playHoverSound, playToggleSound } from '../utils/soundEffects';
import { 
  Menu, 
  X, 
  ChevronDown, 
  ShoppingBag, 
  Sparkles, 
  UtensilsCrossed, 
  Laptop, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  LayoutDashboard,
  MessageSquare,
  Phone,
  Volume2,
  VolumeX
} from 'lucide-react';

export default function Navbar({ onNavigate, currentPage = 'landing' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const [activeNavModule, setActiveNavModule] = useState('retail');
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const closeTimerRef = useRef(null);

  const openModulesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setSolutionsDropdownOpen(true);
  };

  const scheduleCloseModulesMenu = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setSolutionsDropdownOpen(false);
    }, 120);
  };

  const handleSelectModule = (moduleId) => {
    setActiveNavModule(moduleId);
    setSolutionsDropdownOpen(false);
    handleNavClick('industries');
    setTimeout(() => {
      window.dispatchEvent(new CustomEvent('manageo:select-module', { detail: moduleId }));
    }, currentPage !== 'landing' ? 140 : 10);
  };

  const navModules = [
    {
      id: 'retail',
      title: 'Shop & Retail',
      badge: 'Ready',
      badgeClass: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
      iconBg: 'bg-blue-500/15 text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
      spotlightColor: '#38bdf8',
      desc: 'Boutiques, jewelry, grocery marts, Khata & barcode billing',
      Icon: ShoppingBag
    },
    {
      id: 'beauty',
      title: 'Beauty & Salon',
      badge: 'Ready',
      badgeClass: 'bg-purple-500/15 text-purple-300 border border-purple-500/30',
      iconBg: 'bg-purple-500/15 text-purple-400 group-hover:bg-purple-600 group-hover:text-white',
      spotlightColor: '#c084fc',
      desc: 'Parlors, spas, appointments, stylist commissions & bridal',
      Icon: Sparkles
    },
    {
      id: 'restaurant',
      title: 'Restaurant & Hotel',
      badge: 'Beta',
      badgeClass: 'bg-amber-500/15 text-amber-300 border border-amber-500/30',
      iconBg: 'bg-amber-500/15 text-amber-400 group-hover:bg-amber-600 group-hover:text-white',
      spotlightColor: '#fbbf24',
      desc: 'Table floor plan, KOT kitchen tickets & hotel room billing',
      Icon: UtensilsCrossed
    }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    if (currentPage !== 'landing') {
      onNavigate('landing');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isTransparentHeroNav = currentPage === 'landing' && !scrolled && !mobileMenuOpen;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isTransparentHeroNav
        ? 'bg-transparent border-b border-transparent py-4'
        : 'glass-nav border-b border-slate-800/80 shadow-lg shadow-black/25 py-3'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate('landing')} 
            className="cursor-pointer transition-opacity hover:opacity-95"
          >
            <Logo theme="light" size="md" showBadge={true} />
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            
            {/* Industries Dropdown Trigger */}
            <div
              onMouseEnter={openModulesMenu}
              onMouseLeave={scheduleCloseModulesMenu}
            >
              <button 
                onClick={() => setSolutionsDropdownOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60"
              >
                <span>Modules</span>
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${solutionsDropdownOpen ? 'rotate-180 text-cyan-400' : 'text-slate-400'}`} />
              </button>
            </div>

            {/* Zero Hardware / Device Freedom Link */}
            <button 
              onClick={() => handleNavClick('devices')}
              className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60"
            >
              <Laptop className="w-4 h-4 text-emerald-400" />
              <span>Zero Hardware / BYOD</span>
            </button>

            <button 
              onClick={() => handleNavClick('features')}
              className="px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60"
            >
              Features
            </button>

            <button 
              onClick={() => handleNavClick('pricing')}
              className="px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60"
            >
              Pricing (PKR)
            </button>

            <button 
              onClick={() => handleNavClick('contact')}
              className="px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60"
            >
              Contact Us
            </button>

            <button 
              onClick={() => handleNavClick('faq')}
              className="px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors text-slate-200 hover:text-cyan-300 hover:bg-slate-800/60"
            >
              FAQ
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5">
            <button
              type="button"
              data-no-sound="true"
              onClick={() => setSoundOn(toggleSound())}
              title={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
              aria-label={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
              className="p-2 rounded-xl border transition-colors bg-slate-900/70 hover:bg-slate-800 border-slate-700/80 text-slate-300"
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>

            <button 
              onClick={() => onNavigate('login')}
              className="px-4 py-2 text-sm font-bold text-slate-200 hover:text-cyan-300 transition-colors"
            >
              Log in
            </button>

            <Magnet padding={45} magnetStrength={3.5} scale={1.03}>
              <button 
                onClick={() => onNavigate('signup')}
                className="group relative inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 active:scale-[0.98] rounded-xl shadow-md shadow-cyan-500/20 transition-all duration-200"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
            </Magnet>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-1.5">
            <button
              type="button"
              data-no-sound="true"
              onClick={() => setSoundOn(toggleSound())}
              aria-label={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
              className="p-2 rounded-lg border border-slate-800 bg-slate-900/70 text-slate-300"
            >
              {soundOn ? <Volume2 className="w-4 h-4 text-cyan-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
            </button>
            <button 
              onClick={() => onNavigate('login')}
              className="px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:text-cyan-300"
            >
              Log in
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white rounded-lg hover:bg-slate-800"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Full-Width Hover Mega Menu with JellyRadio */}
        {solutionsDropdownOpen && (
          <div
            onMouseEnter={openModulesMenu}
            onMouseLeave={scheduleCloseModulesMenu}
            className="hidden lg:block absolute left-4 right-4 sm:left-6 sm:right-6 lg:left-8 lg:right-8 top-full pt-2.5 z-50 animate-fade-in"
          >
            <div className="bg-[#0b1120]/95 backdrop-blur-xl rounded-3xl shadow-2xl shadow-black/50 border border-slate-800 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-cyan-400">
                    3 Specialized Business Modules
                  </div>
                  <div className="text-xs text-slate-400">
                    Hover or select a module to explore workflows tailored for Pakistan
                  </div>
                </div>

                <div data-no-sound="true">
                  <JellyRadio
                    value={activeNavModule}
                    selectOnHover={true}
                    onChange={(val) => {
                      playToggleSound(true);
                      setActiveNavModule(val);
                    }}
                    onSelect={(val) => handleSelectModule(val)}
                    items={navModules.map((m) => ({
                      value: m.id,
                      label: m.title,
                      icon: <m.Icon className="w-3.5 h-3.5" />
                    }))}
                    chipColor="#0f172a"
                    activeColor="#0ea5e9"
                    textColor="#cbd5e1"
                    activeTextColor="#ffffff"
                    size="md"
                    gap={10}
                    radius={14}
                    swell={0.14}
                    barge={5}
                    ariaLabel="Select ManageO POS Module"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {navModules.map((mod) => {
                  const isActive = activeNavModule === mod.id;
                  const IconComp = mod.Icon;
                  return (
                    <SpotlightCard
                      key={mod.id}
                      theme="dark"
                      spotlightColor={mod.spotlightColor}
                      intensity={isActive ? 0.24 : 0.14}
                      borderGlow={isActive ? 0.9 : 0.65}
                      proximity={80}
                      onMouseEnter={() => {
                        if (activeNavModule !== mod.id) {
                          playHoverSound();
                          setActiveNavModule(mod.id);
                        }
                      }}
                      onClick={() => handleSelectModule(mod.id)}
                      className={`p-4 rounded-2xl border transition-all duration-200 cursor-pointer group text-left ${
                        isActive
                          ? 'bg-slate-900 border-cyan-500/50 shadow-sm'
                          : 'bg-slate-900/60 border-slate-800 hover:bg-slate-900'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div className={`p-2.5 rounded-xl shrink-0 transition-colors ${mod.iconBg}`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-bold text-white flex items-center gap-2 mb-1">
                            <span>{mod.title}</span>
                            <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${mod.badgeClass}`}>
                              {mod.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed">
                            {mod.desc}
                          </p>
                        </div>
                      </div>
                    </SpotlightCard>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Slide-out Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-4 pb-6 border-t border-slate-800 space-y-2 animate-fade-in">
            <button 
              onClick={() => handleNavClick('industries')}
              className="w-full text-left px-3 py-2 text-sm font-bold text-slate-200 hover:bg-slate-800/70 rounded-lg"
            >
              Modules (Retail, Salon, Restaurant)
            </button>
            <button 
              onClick={() => handleNavClick('devices')}
              className="w-full text-left px-3 py-2 text-sm font-bold text-emerald-400 hover:bg-slate-800/70 rounded-lg"
            >
              Zero Hardware / Offline Mode
            </button>
            <button 
              onClick={() => handleNavClick('pricing')}
              className="w-full text-left px-3 py-2 text-sm font-bold text-slate-200 hover:bg-slate-800/70 rounded-lg"
            >
              Pricing in PKR
            </button>
            <button 
              onClick={() => handleNavClick('contact')}
              className="w-full text-left px-3 py-2 text-sm font-bold text-slate-200 hover:bg-slate-800/70 rounded-lg"
            >
              Contact Us &amp; WhatsApp
            </button>
            <button 
              onClick={() => handleNavClick('faq')}
              className="w-full text-left px-3 py-2 text-sm font-bold text-slate-200 hover:bg-slate-800/70 rounded-lg"
            >
              FAQ
            </button>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('signup')}
                className="w-full py-3 text-center text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-cyan-400 rounded-xl"
              >
                Start 14-Day Free Trial
              </button>
            </div>
          </div>
        )}

      </div>
    </header>
  );
}
