import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import IndustryModes from '../components/IndustryModes';
import FeaturesBento from '../components/FeaturesBento';
import HowItWorksSection from '../components/HowItWorksSection';
import DeviceFreedomSection from '../components/DeviceFreedomSection';
import RoadmapSection from '../components/RoadmapSection';
import FAQSection from '../components/FAQSection';
import ContactSection from '../components/ContactSection';
import CTASection from '../components/CTASection';
import Footer from '../components/Footer';
import WhatsAppButton from '../components/WhatsAppButton';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F7F9FF] relative overflow-x-clip">
      <Navbar />
      <main>
        <Hero />
        <IndustryModes />
        <FeaturesBento />
        <HowItWorksSection />
        <DeviceFreedomSection />
        <RoadmapSection />
        <FAQSection />
        <ContactSection />
        <CTASection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
