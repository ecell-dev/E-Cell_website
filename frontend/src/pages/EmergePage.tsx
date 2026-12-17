import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap, ScrollTrigger } from '../emerge/lib/gsap';
import { initLenis, destroyLenis } from '../emerge/lib/lenis';
import CustomCursor from '../emerge/components/CustomCursor';
import FloatingNav from '../emerge/components/FloatingNav';
import HeroSection from '../emerge/components/HeroSection';
import ToolMarquee from '../emerge/components/ToolMarquee';
import AboutBVRITSection from '../emerge/components/AboutBVRITSection';
import AboutECellSection from '../emerge/components/AboutECellSection';
import AboutEmergeSection from '../emerge/components/AboutEmergeSection';
import EventFlowSection from '../emerge/components/EventFlowSection';
import SpeakersSection from '../emerge/components/SpeakersSection';
import EmergeIdGenerator from '../emerge/components/EmergeIdGenerator';
import RegistrationSection from '../emerge/components/RegistrationSection';
import FAQSection from '../emerge/components/FAQSection';
import Footer from '../emerge/components/Footer';
import QuickInquiryDrawer from '../emerge/components/QuickInquiryDrawer';
import EmergeAmbientBackdrop from '../emerge/components/EmergeAmbientBackdrop';
import '../emerge/emerge.css';

export default function EmergePage() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    // Update browser tab & social metadata for the EMERGE'27 experience
    const prevTitle = document.title;
    const descMeta = document.querySelector('meta[name="description"]');
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    const prevDesc = descMeta?.getAttribute('content') ?? null;
    const prevOgTitle = ogTitleMeta?.getAttribute('content') ?? null;
    const prevOgDesc = ogDescMeta?.getAttribute('content') ?? null;

    document.title = "EMERGE'27 — Circular Economy for Creativity | E-Cell BVRIT";
    descMeta?.setAttribute(
      'content',
      "EMERGE'27 (21–22 January 2027) by E-Cell BVRIT — Circular Economy for Creativity. Individual registration (₹99), single-track two-day summit.",
    );
    ogTitleMeta?.setAttribute('content', "EMERGE'27 — Circular Economy for Creativity");
    ogDescMeta?.setAttribute(
      'content',
      '21–22 January 2027 • BVRIT Narsapur • Individual Registration ₹99 • Single Track.',
    );

    // Pause main site GlobalBackground Three.js loop while EMERGE's own 3D scene runs
    window.dispatchEvent(new CustomEvent('ecell:overlay-active', { detail: { active: true } }));

    const lenis = initLenis();
    let lenisRaf: ((time: number) => void) | null = null;

    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);

      lenisRaf = (time: number) => {
        lenis.raf(time * 1000);
      };
      gsap.ticker.add(lenisRaf);
      gsap.ticker.lagSmoothing(0);
    }

    const refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 400);

    return () => {
      clearTimeout(refreshTimeout);
      if (lenisRaf) gsap.ticker.remove(lenisRaf);
      destroyLenis();
      document.title = prevTitle;
      if (prevDesc !== null) descMeta?.setAttribute('content', prevDesc);
      if (prevOgTitle !== null) ogTitleMeta?.setAttribute('content', prevOgTitle);
      if (prevOgDesc !== null) ogDescMeta?.setAttribute('content', prevOgDesc);
      window.dispatchEvent(new CustomEvent('ecell:overlay-active', { detail: { active: false } }));
    };
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="emerge-root relative min-h-screen bg-[#010714] text-[#F7F9FC] selection:bg-[#FF8A1F] selection:text-[#03142B]"
    >
      <EmergeAmbientBackdrop />
      <CustomCursor />
      <FloatingNav />
      <QuickInquiryDrawer />

      <main ref={mainRef} id="main-content" role="main" className="relative z-10 bg-transparent min-h-screen">
        {/* 3D interactive hero animation, EMERGE'27 branding & dedicated Sponsors space */}
        <div id="hero-root" style={{ height: '450vh', position: 'relative' }}>
          <HeroSection />
        </div>

        {/* Dynamic Continuous Creative Ticker */}
        <ToolMarquee />

        {/* 1. About BVRIT */}
        <AboutBVRITSection />

        {/* 2. About E-Cell */}
        <AboutECellSection />

        {/* 3. About EMERGE'27 */}
        <AboutEmergeSection />

        {/* 4. Flow of the Event */}
        <EventFlowSection />

        {/* 5. Keynote Speakers & Titans */}
        <SpeakersSection />

        {/* 6. Personalized Participant ID Generator */}
        <EmergeIdGenerator />

        {/* 7. Individual Registration Form (2-step with UPI & Delegate Pass) */}
        <RegistrationSection />

        {/* 8. Frequently Asked Questions */}
        <FAQSection />

        {/* 9. Footer */}
        <Footer />
      </main>
    </motion.div>
  );
}
