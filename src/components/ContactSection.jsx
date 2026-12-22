import React, { useState } from 'react';
import { CONTACT_DETAILS } from '../config/publicLinks';
import { AVAILABLE_PANELS } from '../data/handoffContent';
import {
  MessageSquare,
  Phone,
  Mail,
  Globe,
  ExternalLink,
  CalendarCheck,
  Send,
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    workspace: 'Retail Store',
    notes: '',
  });

  const buildInquiryText = () => {
    const parts = [
      'Hello ManageO POS Team, I would like to book a demo / consultation.',
      `Workspace: ${formData.workspace}`,
      formData.name ? `Name: ${formData.name}` : null,
      formData.businessName ? `Business: ${formData.businessName}` : null,
      formData.phone ? `Contact: ${formData.phone}` : null,
      formData.notes ? `Notes: ${formData.notes}` : null,
    ].filter(Boolean);
    return parts.join('\n');
  };

  const handleBookViaWhatsapp = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${CONTACT_DETAILS.whatsappNumber}?text=${encodeURIComponent(
      buildInquiryText()
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailFallback = () => {
    const subject = encodeURIComponent(
      `ManageO POS Demo Request — ${formData.businessName || formData.workspace}`
    );
    const body = encodeURIComponent(buildInquiryText());
    window.location.href = `mailto:${CONTACT_DETAILS.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-20 md:py-28 bg-white border-b border-slate-200/70 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold uppercase tracking-wider mb-3">
            <CalendarCheck className="w-3.5 h-3.5" />
            Book a Demo &amp; Contact
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Talk to our team or{' '}
            <span className="text-[#0072F5]">schedule a walkthrough.</span>
          </h2>
          <p className="mt-3 sm:mt-4 text-sm sm:text-lg text-slate-600">
            Reach us directly on WhatsApp, phone, or email for a guided demo of Retail Store, Salon &amp; Beauty, or Aesthetic Clinic workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct WhatsApp, Contact Channels & Linsol Partner Link */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            {/* Primary WhatsApp CTA Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl sm:rounded-3xl p-6 text-white shadow-xl shadow-emerald-500/15">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/20 rounded-full text-[11px] font-bold uppercase tracking-wider mb-3">
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                Direct WhatsApp Support
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold">Chat on WhatsApp</h3>
              <p className="text-xs sm:text-sm text-emerald-50/95 mt-1.5 leading-relaxed">
                Tap below to open WhatsApp directly (mobile app or WhatsApp Web) with our onboarding contact.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <a
                  href={CONTACT_DETAILS.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white text-emerald-900 hover:bg-emerald-50 text-xs sm:text-sm font-bold rounded-xl shadow transition-transform active:scale-95"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Open WhatsApp ({CONTACT_DETAILS.phoneDisplay})</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>

            {/* Direct Phone, Email & Linsol Partner Info */}
            <div className="bg-[#F7F9FF] rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-200/80 space-y-4">
              <a
                href={CONTACT_DETAILS.phoneHref}
                className="flex items-start gap-3.5 group"
              >
                <div className="p-2.5 rounded-xl bg-blue-100 text-[#0072F5] shrink-0">
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Phone / WhatsApp
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#0072F5] transition-colors">
                    {CONTACT_DETAILS.phoneDisplay}
                  </div>
                </div>
              </a>

              <a
                href={CONTACT_DETAILS.emailHref}
                className="flex items-start gap-3.5 pt-3.5 border-t border-slate-200/80 group"
              >
                <div className="p-2.5 rounded-xl bg-purple-100 text-[#8024E8] shrink-0">
                  <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Email Inquiries
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#0072F5] transition-colors break-all">
                    {CONTACT_DETAILS.email}
                  </div>
                </div>
              </a>

              <a
                href={CONTACT_DETAILS.partnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3.5 pt-3.5 border-t border-slate-200/80 group"
              >
                <div className="p-2.5 rounded-xl bg-cyan-100 text-cyan-700 shrink-0">
                  <Globe className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    Partner &amp; Operating Company
                  </div>
                  <div className="text-sm font-bold text-[#0F172A] group-hover:text-[#0072F5] transition-colors inline-flex items-center gap-1.5">
                    <span>{CONTACT_DETAILS.partnerName} ({CONTACT_DETAILS.partnerLabel})</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-60" />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Visit our operating partner website for broader business &amp; digital solutions.
                  </p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Book a Demo Form */}
          <div className="lg:col-span-7 bg-[#F7F9FF] rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-slate-200/80 shadow-xs">
            <form onSubmit={handleBookViaWhatsapp} className="space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
                  Book a Live Demo
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  Share your business details and launch your request directly in WhatsApp or email.
                </p>
              </div>

              {/* Workspace Picker */}
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Which Workspace Would You Like to See?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {AVAILABLE_PANELS.map((panel) => {
                    const selected = formData.workspace === panel.name;
                    const isPurple = panel.accent === 'purple';
                    return (
                      <button
                        key={panel.slug}
                        type="button"
                        onClick={() => setFormData({ ...formData, workspace: panel.name })}
                        className={`p-2.5 sm:p-3 rounded-xl border text-left flex flex-col sm:flex-row items-center gap-1.5 sm:gap-2 transition-all ${
                          selected
                            ? isPurple
                              ? 'border-[#8024E8] bg-purple-50 text-[#0F172A] font-bold shadow-xs'
                              : 'border-[#0072F5] bg-blue-50 text-[#0F172A] font-bold shadow-xs'
                            : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <img src={panel.icon} alt="" className="w-4 h-4 shrink-0" />
                        <span className="text-[11px] sm:text-xs text-center sm:text-left truncate max-w-full">
                          <span className="sm:hidden">{panel.shortName}</span>
                          <span className="hidden sm:inline">{panel.name}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="demo-name"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0072F5]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-business"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Business / Clinic / Salon Name
                  </label>
                  <input
                    id="demo-business"
                    type="text"
                    required
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    placeholder="Your store or studio name"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0072F5]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-phone"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Your Phone / WhatsApp Number (Optional)
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+92 3XX XXXXXXX"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0072F5]"
                />
              </div>

              <div>
                <label
                  htmlFor="demo-notes"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Branches or Questions (Optional)
                </label>
                <textarea
                  id="demo-notes"
                  rows={3}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Tell us how many counters/branches or which workflows you want to preview..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#0072F5]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <button
                  type="submit"
                  className="flex-1 py-3.5 px-5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-md shadow-emerald-600/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Book Demo on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleEmailFallback}
                  className="py-3.5 px-5 bg-white hover:bg-slate-100 text-[#0F172A] font-bold rounded-xl border border-slate-300 transition-colors flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <Send className="w-4 h-4 text-[#0072F5]" />
                  <span>Send via Email</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

