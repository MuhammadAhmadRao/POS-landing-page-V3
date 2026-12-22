import React from 'react';
import Logo from './Logo';
import { AVAILABLE_PANELS, BRAND_IDENTITY } from '../data/handoffContent';
import { PUBLIC_LINKS, CONTACT_DETAILS } from '../config/publicLinks';
import { ArrowUp, MessageSquare, Phone, Mail, Globe, ExternalLink } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToPanel = (slug) => {
    window.dispatchEvent(new CustomEvent('manageo:select-panel', { detail: slug }));
    const el = document.getElementById('solutions');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-14 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-slate-800">
          {/* Official Brand & Partner Summary */}
          <div className="lg:col-span-1 space-y-4">
            <a href="#top" className="inline-block" aria-label="ManageO POS Top">
              <Logo theme="light" size="md" />
            </a>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-xs">
              {BRAND_IDENTITY.positioning} Shared branch and stock core with dedicated workflows for Retail Stores, Salons &amp; Beauty, and Aesthetic Clinics.
            </p>
            <div className="pt-1">
              <a
                href={CONTACT_DETAILS.partnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-xs font-semibold text-slate-200 hover:text-cyan-300 transition-colors"
              >
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>Partner: {CONTACT_DETAILS.partnerName} ({CONTACT_DETAILS.partnerLabel})</span>
                <ExternalLink className="w-3 h-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Available Workspaces */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Available Workspaces
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {AVAILABLE_PANELS.map((panel) => (
                <li key={panel.slug}>
                  <button
                    type="button"
                    onClick={() => scrollToPanel(panel.slug)}
                    className="hover:text-white transition-colors flex items-center justify-between w-full max-w-[220px]"
                  >
                    <span>{panel.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                        panel.accent === 'purple'
                          ? 'bg-purple-950 text-purple-300'
                          : 'bg-blue-950 text-cyan-300'
                      }`}
                    >
                      Available
                    </span>
                  </button>
                </li>
              ))}
              <li>
                <a href="#roadmap" className="text-cyan-400 hover:text-cyan-300 font-semibold">
                  Planned Sectors Roadmap →
                </a>
              </li>
            </ul>
          </div>

          {/* Explore Platform */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Explore Platform
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Shared Capabilities
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  Account &amp; Workflow Journey
                </a>
              </li>
              <li>
                <a href="#devices" className="hover:text-white transition-colors">
                  Responsive &amp; Hardware Scope
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Book a Demo
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Contact & Application Links */}
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact &amp; App Access
            </div>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 hover:text-emerald-300 font-bold inline-flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp: {CONTACT_DETAILS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_DETAILS.phoneHref}
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-blue-400" />
                  <span>{CONTACT_DETAILS.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_DETAILS.emailHref}
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5 break-all"
                >
                  <Mail className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  <span>{CONTACT_DETAILS.email}</span>
                </a>
              </li>
              <li className="pt-2 border-t border-slate-800/80 flex items-center gap-3">
                <a
                  href={PUBLIC_LINKS.signupUrl}
                  className="text-cyan-400 hover:text-cyan-300 font-bold"
                >
                  Create Account →
                </a>
                <a href={PUBLIC_LINKS.loginUrl} className="hover:text-white transition-colors">
                  Sign In
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 ManageO POS · In partnership with{' '}
            <a
              href={CONTACT_DETAILS.partnerUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-300 hover:text-cyan-300 underline-offset-2 hover:underline"
            >
              {CONTACT_DETAILS.partnerName} ({CONTACT_DETAILS.partnerLabel})
            </a>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg border border-slate-800 transition-colors"
            title="Back to Top"
          >
            <span>Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
