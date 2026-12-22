import React, { useState, useEffect } from 'react';
import { AVAILABLE_PANELS } from '../data/handoffContent';
import { PUBLIC_LINKS } from '../config/publicLinks';
import { Check, ArrowRight, Info, Monitor, Smartphone, ShoppingCart, Package, Maximize2, X } from 'lucide-react';

export default function IndustryModes() {
  const [activeTab, setActiveTab] = useState('retail');
  const [activeCaptureKey, setActiveCaptureKey] = useState('dashboard');
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const onSelectPanel = (e) => {
      if (e.detail && AVAILABLE_PANELS.some((p) => p.slug === e.detail)) {
        setActiveTab(e.detail);
        setActiveCaptureKey('dashboard');
      }
    };
    window.addEventListener('manageo:select-panel', onSelectPanel);
    return () => window.removeEventListener('manageo:select-panel', onSelectPanel);
  }, []);

  const currentPanel = AVAILABLE_PANELS.find((p) => p.slug === activeTab) || AVAILABLE_PANELS[0];
  const isPurple = currentPanel.accent === 'purple';

  const captureTabs = [
    { key: 'dashboard', label: 'Dashboard', icon: Monitor },
    { key: 'operations', label: currentPanel.slug === 'retail' ? 'POS Checkout' : 'Walk-in / POS', icon: ShoppingCart },
    ...(currentPanel.captures.catalog
      ? [
          {
            key: 'catalog',
            label: currentPanel.slug === 'retail' ? 'Products' : 'Services & Packages',
            icon: Package,
          },
        ]
      : []),
    { key: 'mobile', label: 'Mobile Web', icon: Smartphone },
  ];

  const resolvedKey = currentPanel.captures[activeCaptureKey] ? activeCaptureKey : 'dashboard';
  const currentCapture = currentPanel.captures[resolvedKey];

  const switchPanel = (slug) => {
    setActiveTab(slug);
    setActiveCaptureKey('dashboard');
  };

  return (
    <section id="solutions" className="py-16 sm:py-20 md:py-28 bg-white border-y border-slate-200/70 scroll-mt-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3">
            <span className="w-2 h-2 rounded-full bg-[#0072F5]" />
            3 Dedicated Operational Workspaces
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            One platform.{' '}
            <span className="text-[#0072F5]">Built around your workflow.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Select a workspace to inspect its real screens and verified capabilities.
          </p>
        </div>

        {/* 3 Available Solution Tabs */}
        <div className="flex justify-center mb-8 sm:mb-10">
          <div
            role="tablist"
            aria-label="Available ManageO Workspaces"
            className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto p-1.5 bg-slate-100 rounded-2xl border border-slate-200/80 gap-1"
          >
            {AVAILABLE_PANELS.map((panel) => {
              const isActive = activeTab === panel.slug;
              const panelPurple = panel.accent === 'purple';

              return (
                <button
                  key={panel.slug}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => switchPanel(panel.slug)}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-2.5 px-2.5 sm:px-5 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                    isActive
                      ? 'bg-white text-slate-950 shadow-md border border-slate-200/70'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-white/60'
                  }`}
                >
                  <img src={panel.icon} alt="" className="w-4 h-4 shrink-0" />
                  <span className="truncate max-w-full">
                    <span className="sm:hidden">{panel.shortName}</span>
                    <span className="hidden sm:inline">{panel.name}</span>
                  </span>
                  <span
                    className={`hidden md:inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      panelPurple
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    Available
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Workspace Showcase Card */}
        <div
          role="tabpanel"
          className="bg-[#F7F9FF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-10 border border-slate-200/80 shadow-xs"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Real Workspace Details & Capabilities */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                    isPurple
                      ? 'bg-purple-100 text-purple-900'
                      : 'bg-blue-100 text-blue-900'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isPurple ? 'bg-[#8024E8]' : 'bg-[#0072F5]'
                    }`}
                  />
                  {currentPanel.statusLabel}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {currentPanel.audience}
                </span>
              </div>

              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] leading-tight">
                  {currentPanel.name}:{' '}
                  <span className={isPurple ? 'text-[#8024E8]' : 'text-[#0072F5]'}>
                    {currentPanel.headline}
                  </span>
                </h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3">
                  {currentPanel.summary}
                </p>
              </div>

              {/* Verified Workspace Capabilities */}
              <ul className="space-y-2.5 pt-1">
                {currentPanel.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                    <span
                      className={`p-1 rounded-md shrink-0 mt-0.5 ${
                        isPurple
                          ? 'bg-purple-100 text-[#8024E8]'
                          : 'bg-blue-100 text-[#0072F5]'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span className="leading-snug">{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Honest Operational Qualification */}
              <div className="p-3 bg-white rounded-xl border border-slate-200/80 flex items-start gap-2 text-xs text-slate-600">
                <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>{currentPanel.qualification}</span>
              </div>

              {/* External Auth CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PUBLIC_LINKS.signupUrl}
                  className={`inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white rounded-xl shadow-md transition-all active:scale-[0.98] ${
                    isPurple
                      ? 'bg-[#8024E8] hover:bg-purple-700 shadow-purple-500/20'
                      : 'bg-[#0072F5] hover:bg-blue-700 shadow-blue-500/20'
                  }`}
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href={PUBLIC_LINKS.loginUrl}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-colors"
                >
                  <span>Sign In</span>
                </a>
              </div>
            </div>

            {/* Right Column: Real ManageO UI Screen Switcher */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-3 sm:p-4 shadow-xl border border-slate-200/90">
                {/* Screen Switcher Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {captureTabs.map((tab) => {
                      const Icon = tab.icon;
                      const selected = resolvedKey === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setActiveCaptureKey(tab.key)}
                          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                            selected
                              ? isPurple
                                ? 'bg-[#8024E8] text-white'
                                : 'bg-[#0072F5] text-white'
                              : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5" />
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors"
                    title="View larger screenshot"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Expand</span>
                  </button>
                </div>

                {/* Proportional Real Screenshot Display */}
                {resolvedKey === 'mobile' ? (
                  <div className="bg-slate-900 rounded-xl p-4 sm:p-6 flex justify-center">
                    <div className="w-56 sm:w-64 rounded-[26px] border-4 border-slate-700 bg-white overflow-hidden shadow-2xl max-h-[430px] overflow-y-auto">
                      <img
                        src={currentCapture.src}
                        alt={currentCapture.alt}
                        loading="lazy"
                        className="w-full h-auto block"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-[16/10]">
                    <img
                      src={currentCapture.src}
                      alt={currentCapture.alt}
                      width={1600}
                      height={1000}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                {/* Truthful Screenshot Caption */}
                <div className="pt-3 flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span>{currentCapture.caption}</span>
                  <span className="font-mono text-[11px] text-slate-400 shrink-0 hidden sm:inline">
                    {currentCapture.route}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Simple Accessible Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs p-4 sm:p-8 flex items-center justify-center"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={currentCapture.alt}
        >
          <div
            className="max-w-6xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-slate-200 flex items-center justify-between gap-3">
              <div className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {currentCapture.caption}
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                aria-label="Close preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-y-auto bg-slate-950 flex justify-center p-2">
              <img
                src={currentCapture.src}
                alt={currentCapture.alt}
                className="max-w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
