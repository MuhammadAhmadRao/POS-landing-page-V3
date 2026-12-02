import React, { useState } from 'react';
import { COMPANY_CONTACT } from '../data/mockData';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Send,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  ShoppingBag,
  UtensilsCrossed
} from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    phone: '',
    city: 'Islamabad',
    module: 'retail',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      // Keep success state
    }, 500);
  };

  return (
    <section id="contact" className="py-12 sm:py-20 md:py-28 bg-[#070b14] border-b border-slate-800/80 scroll-mt-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-[11px] sm:text-xs font-bold uppercase tracking-wider mb-3 border border-cyan-500/25">
            Get In Touch
          </div>
          <h2 className="text-2xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Speak with our team in Pakistan. <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300 bg-clip-text text-transparent">
              We&apos;re here to help you get started.
            </span>
          </h2>
          <p className="mt-2.5 sm:mt-4 text-xs sm:text-lg text-slate-400">
            Book a live demo, choose your Retail, Salon or Restaurant module, or request multi-branch consultation.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
          {/* Left Column: Direct Contacts, WhatsApp & Socials */}
          <div className="lg:col-span-5 space-y-3 sm:space-y-6">
            {/* Instant WhatsApp Card */}
            <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-white shadow-xl shadow-emerald-500/10 border border-emerald-400/20 relative overflow-hidden">
              <div className="relative z-10 space-y-2.5 sm:space-y-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 sm:py-1 bg-white/15 backdrop-blur-md rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  Fastest Response (Avg. 3 mins)
                </div>
                <h3 className="text-lg sm:text-2xl font-black">Chat on WhatsApp</h3>
                <p className="hidden sm:block text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                  Message our Pakistan onboarding advisors directly on WhatsApp for instant pricing quotes, questions, or a rapid video demo.
                </p>
                <div className="pt-0.5 sm:pt-2">
                  <a
                    href={COMPANY_CONTACT.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 bg-white text-emerald-900 hover:bg-emerald-50 text-xs sm:text-sm font-bold rounded-xl shadow transition-transform active:scale-95"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>Open WhatsApp ({COMPANY_CONTACT.whatsapp})</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>
              </div>
            </div>

            {/* Compact Mobile Call & Email Quick Pills (< lg only — desktop shows full cards below) */}
            <div className="grid grid-cols-2 gap-2.5 lg:hidden">
              <a
                href={`tel:${COMPANY_CONTACT.phone}`}
                className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/85 border border-slate-800 text-xs font-bold text-slate-200 hover:border-slate-700"
              >
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <span className="truncate">Call Helpline</span>
              </a>
              <a
                href={`mailto:${COMPANY_CONTACT.email}`}
                className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/85 border border-slate-800 text-xs font-bold text-slate-200 hover:border-slate-700"
              >
                <Mail className="w-4 h-4 text-purple-400 shrink-0" />
                <span className="truncate">Email Team</span>
              </a>
            </div>

            {/* Direct Phone & Email info (Desktop) */}
            <div className="hidden lg:block bg-slate-900/85 rounded-3xl p-6 border border-slate-800 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-blue-500/15 text-blue-400 border border-blue-500/25 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Phone Helpline</div>
                  <a href={`tel:${COMPANY_CONTACT.phone}`} className="text-sm font-bold text-white hover:text-cyan-400">
                    {COMPANY_CONTACT.phone}
                  </a>
                  <div className="text-xs text-slate-400">Mon - Sat, 9:00 AM - 9:00 PM PKT</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-slate-800">
                <div className="p-2.5 rounded-xl bg-purple-500/15 text-purple-400 border border-purple-500/25 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Email Enquiries</div>
                  <a href={`mailto:${COMPANY_CONTACT.email}`} className="text-sm font-bold text-white hover:text-cyan-400">
                    {COMPANY_CONTACT.email}
                  </a>
                  <div className="text-xs text-slate-400">Responses within 2 business hours</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-3 border-t border-slate-800">
                <div className="p-2.5 rounded-xl bg-amber-500/15 text-amber-400 border border-amber-500/25 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase">Offices in Pakistan</div>
                  <div className="text-xs text-slate-300 font-semibold space-y-1 mt-1">
                    <div>• <strong>Islamabad:</strong> Blue Area, F-5/1</div>
                    <div>• <strong>Lahore:</strong> Main Boulevard, Gulberg III</div>
                    <div>• <strong>Karachi:</strong> Harbor Front, Clifton Block 4</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <div className="hidden lg:block bg-slate-900/85 rounded-2xl p-5 border border-slate-800">
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
                Follow Our Official Socials:
              </div>
              <div className="flex flex-wrap gap-2">
                {COMPANY_CONTACT.socials.map((soc, idx) => (
                  <a
                    key={idx}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 bg-slate-950 hover:bg-slate-800 text-slate-200 hover:text-cyan-300 border border-slate-800 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
                  >
                    <span>{soc.name}</span>
                    <span className="text-[10px] text-slate-500 font-normal">({soc.handle})</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Inquiry Form */}
          <div className="lg:col-span-7 bg-slate-900/90 rounded-2xl sm:rounded-3xl p-4 sm:p-8 border border-slate-800 shadow-2xl">
            {submitted ? (
              <div className="py-10 sm:py-12 text-center space-y-4 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-white">Thank You, {formData.name}!</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                  Your inquiry for <strong>{formData.businessName || 'your business'}</strong> has been received. One of our Pakistani POS specialists will reach out via WhatsApp at <strong>{formData.phone}</strong> shortly.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-bold text-cyan-400 hover:underline"
                  >
                    Send another inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
                <div>
                  <h3 className="text-base sm:text-2xl font-black text-white">
                    Book a Free Demo or Request Consultation
                  </h3>
                  <p className="hidden sm:block text-xs sm:text-sm text-slate-400 mt-1">
                    Fill in your business details and we&apos;ll configure a personalized demo sandbox for you.
                  </p>
                </div>

                {/* Module Selector — compact 3-across row on mobile */}
                <div>
                  <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5 sm:mb-2">
                    Select Module
                  </label>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, module: 'retail' })}
                      className={`p-2 sm:p-3 rounded-xl border text-left flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2 transition-all ${
                        formData.module === 'retail'
                          ? 'border-cyan-500 bg-blue-950/60 text-white font-bold'
                          : 'border-slate-800 bg-slate-950/70 hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <ShoppingBag className="w-4 h-4 text-cyan-400 shrink-0" />
                      <div className="text-[11px] sm:text-xs text-center sm:text-left">
                        <div className="sm:hidden">Retail</div>
                        <div className="hidden sm:block">Shop &amp; Retail</div>
                        <div className="hidden sm:block text-[10px] text-emerald-400 font-semibold">Ready to Ship</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, module: 'beauty' })}
                      className={`p-2 sm:p-3 rounded-xl border text-left flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2 transition-all ${
                        formData.module === 'beauty'
                          ? 'border-purple-500 bg-purple-950/60 text-white font-bold'
                          : 'border-slate-800 bg-slate-950/70 hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
                      <div className="text-[11px] sm:text-xs text-center sm:text-left">
                        <div className="sm:hidden">Salon</div>
                        <div className="hidden sm:block">Beauty &amp; Salon</div>
                        <div className="hidden sm:block text-[10px] text-purple-400 font-semibold">Ready to Ship</div>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, module: 'restaurant' })}
                      className={`p-2 sm:p-3 rounded-xl border text-left flex flex-col sm:flex-row items-center sm:items-center gap-1 sm:gap-2 transition-all ${
                        formData.module === 'restaurant'
                          ? 'border-amber-500 bg-amber-950/50 text-white font-bold'
                          : 'border-slate-800 bg-slate-950/70 hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <UtensilsCrossed className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="text-[11px] sm:text-xs text-center sm:text-left">
                        <div className="sm:hidden">Dining</div>
                        <div className="hidden sm:block">Restaurant &amp; Hotel</div>
                        <div className="hidden sm:block text-[10px] text-amber-400 font-semibold">In Development</div>
                      </div>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-4">
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider mb-1 sm:mb-1.5">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Asad Rao"
                      className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-950/85 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider mb-1 sm:mb-1.5">
                      Business / Store Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      placeholder="e.g. Linsol Apparel & Mart"
                      className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-950/85 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-slate-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider mb-1 sm:mb-1.5">
                      WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="0300 1234567"
                      className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-950/85 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] sm:text-xs font-bold text-slate-300 uppercase tracking-wider mb-1 sm:mb-1.5">
                      City
                    </label>
                    <select
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3 sm:px-3.5 py-2 sm:py-2.5 bg-slate-950/85 border border-slate-700/80 text-slate-100 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-slate-900 cursor-pointer"
                    >
                      <option value="Islamabad">Islamabad</option>
                      <option value="Lahore">Lahore</option>
                      <option value="Karachi">Karachi</option>
                      <option value="Rawalpindi">Rawalpindi</option>
                      <option value="Faisalabad">Faisalabad</option>
                      <option value="Multan">Multan</option>
                      <option value="Peshawar">Peshawar</option>
                      <option value="Sialkot">Sialkot</option>
                      <option value="Gujranwala">Gujranwala</option>
                      <option value="Other">Other City</option>
                    </select>
                  </div>
                </div>

                <div className="hidden sm:block">
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    Any Questions or Specific Requirements? (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about how many counters, branches or specific needs you have..."
                    className="w-full px-3.5 py-2.5 bg-slate-950/85 border border-slate-700/80 text-slate-100 placeholder:text-slate-500 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:bg-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 sm:py-3.5 bg-gradient-to-r from-blue-500 to-cyan-400 hover:from-blue-600 hover:to-cyan-500 text-white font-bold rounded-xl shadow-lg shadow-cyan-500/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2 text-xs sm:text-sm"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry (Free Consultation)</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
