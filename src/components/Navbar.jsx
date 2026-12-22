import React, { useState, useEffect, useRef } from 'react';
import Logo from './Logo';
import { PUBLIC_LINKS } from '../config/publicLinks';
import { AVAILABLE_PANELS } from '../data/handoffContent';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [solutionsDropdownOpen, setSolutionsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const openMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setSolutionsDropdownOpen(true);
  };

  const scheduleCloseMenu = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setSolutionsDropdownOpen(false), 120);
  };

  const scrollToSection = (sectionId) => {
    setMobileMenuOpen(false);
    setSolutionsDropdownOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectPanel = (slug) => {
    window.dispatchEvent(new CustomEvent('manageo:select-panel', { detail: slug }));
    scrollToSection('solutions');
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-slate-200/80 shadow-sm py-3'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-100 py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          {/* Official ManageO Brand Logo */}
          <a
            href="#top"
            aria-label="ManageO POS Home"
            className="inline-flex items-center shrink-0 transition-opacity hover:opacity-90"
          >
            <Logo theme="dark" size="md" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Primary Navigation">
            <div
              className="relative"
              onMouseEnter={openMenu}
              onMouseLeave={scheduleCloseMenu}
            >
              <button
                type="button"
                onClick={() => setSolutionsDropdownOpen((prev) => !prev)}
                aria-expanded={solutionsDropdownOpen}
                className="flex items-center gap-1.5 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#0072F5] rounded-lg hover:bg-slate-50 transition-colors"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    solutionsDropdownOpen ? 'rotate-180 text-[#0072F5]' : 'text-slate-400'
                  }`}
                />
              </button>

              {solutionsDropdownOpen && (
                <div
                  onMouseEnter={openMenu}
                  onMouseLeave={scheduleCloseMenu}
                  className="absolute left-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2.5 animate-fade-in z-50"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-3 py-1.5">
                    3 Available Workspaces
                  </div>
                  {AVAILABLE_PANELS.map((panel) => {
                    const isPurple = panel.accent === 'purple';
                    return (
                      <button
                        key={panel.slug}
                        type="button"
                        onClick={() => handleSelectPanel(panel.slug)}
                        className={`w-full flex items-start gap-3 p-2.5 rounded-xl transition-colors text-left group ${
                          isPurple ? 'hover:bg-purple-50/80' : 'hover:bg-blue-50/80'
                        }`}
                      >
                        <div
                          className={`p-2 rounded-lg shrink-0 ${
                            isPurple ? 'bg-purple-50' : 'bg-blue-50'
                          }`}
                        >
                          <img src={panel.icon} alt="" className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-bold text-slate-900 flex items-center gap-2">
                            <span>{panel.name}</span>
                            <span
                              className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                isPurple
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}
                            >
                              Available
                            </span>
                          </div>
                          <div className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                            {panel.audience}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  <div className="mt-1.5 pt-1.5 border-t border-slate-100 px-3 py-1">
                    <button
                      type="button"
                      onClick={() => scrollToSection('roadmap')}
                      className="text-xs font-semibold text-slate-600 hover:text-[#0072F5] flex items-center gap-1"
                    >
                      <span>View 6 planned future sectors</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#0072F5] rounded-lg hover:bg-slate-50 transition-colors"
            >
              Features
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#0072F5] rounded-lg hover:bg-slate-50 transition-colors"
            >
              How It Works
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('roadmap')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#0072F5] rounded-lg hover:bg-slate-50 transition-colors"
            >
              Roadmap
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#0072F5] rounded-lg hover:bg-slate-50 transition-colors"
            >
              FAQ
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-[#0072F5] rounded-lg hover:bg-slate-50 transition-colors"
            >
              Book Demo
            </button>
          </nav>

          {/* Desktop External Auth CTAs */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={PUBLIC_LINKS.loginUrl}
              className="px-4 py-2 text-sm font-bold text-slate-700 hover:text-[#0072F5] rounded-xl hover:bg-slate-50 transition-colors"
            >
              Sign In
            </a>

            <a
              href={PUBLIC_LINKS.signupUrl}
              className="group inline-flex items-center justify-center px-5 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-[#0062FF] via-[#0072F5] to-[#00A8FF] hover:brightness-105 active:scale-[0.98] rounded-xl shadow-sm shadow-blue-500/20 transition-all duration-200"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4 ml-1.5 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Mobile Action + Menu Toggle */}
          <div className="flex sm:hidden items-center gap-1.5">
            <a
              href={PUBLIC_LINKS.loginUrl}
              className="px-3 py-2 text-xs font-bold text-slate-700 hover:text-[#0072F5] rounded-lg"
            >
              Sign In
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2.5 text-slate-700 hover:text-slate-950 rounded-xl hover:bg-slate-100"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden pt-3 pb-4 mt-3 border-t border-slate-100 space-y-1 animate-fade-in">
            <button
              type="button"
              onClick={() => scrollToSection('solutions')}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 rounded-xl"
            >
              Available Workspaces (Retail, Salon, Clinic)
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('features')}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 rounded-xl"
            >
              Platform Capabilities
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('how-it-works')}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 rounded-xl"
            >
              How It Works
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('roadmap')}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 rounded-xl"
            >
              Planned Sectors Roadmap
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 rounded-xl"
            >
              FAQ
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full text-left px-3 py-2.5 text-sm font-bold text-emerald-700 hover:bg-emerald-50/60 rounded-xl"
            >
              Contact &amp; Book a Demo (WhatsApp)
            </button>

            <div className="pt-2 flex flex-col gap-2">
              <a
                href={PUBLIC_LINKS.signupUrl}
                className="w-full py-3 text-center text-sm font-bold text-white bg-gradient-to-r from-[#0062FF] to-[#00A8FF] rounded-xl shadow-sm"
              >
                Create Account
              </a>
              <a
                href={PUBLIC_LINKS.loginUrl}
                className="w-full py-2.5 text-center text-sm font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl"
              >
                Sign In to Existing Account
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
