import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import SectionTwo from './components/SectionTwo';
import ThePathSection from './components/ThePathSection';
import ProgramsSection from './components/ProgramsSection';
import CoachesSection from './components/CoachesSection';
import PricingSection from './components/PricingSection';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';
import JoinModal from './components/JoinModal';
import SamuraiScrollFX from './components/SamuraiScrollFX';
import SplashCursor from './components/SplashCursor';

export function App() {
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  // Initialize Lenis Smooth Scroll Engine — optimized for 60fps fluidity
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1.5,
      infinite: false,
      lerp: 0.1,
      wheelMultiplier: 0.8,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] font-inter selection:bg-[#E10600] selection:text-white relative overflow-x-hidden">
      {/* WebGL Crimson Fluid Splash Cursor — Low-res for performance */}
      <SplashCursor 
        COLOR="#E10600"
        RAINBOW_MODE={false}
        SIM_RESOLUTION={32}
        DYE_RESOLUTION={256}
        DENSITY_DISSIPATION={4.5}
        VELOCITY_DISSIPATION={3.0}
        PRESSURE_ITERATIONS={4}
        SPLAT_RADIUS={0.06}
        SPLAT_FORCE={1200}
        SHADING={false}
        CURL={0}
      />

      {/* Samurai Katana Scroll FX (Edge Rail & Top Beam) */}
      <SamuraiScrollFX />

      {/* Fixed Transparent Navigation Bar */}
      <Navbar onOpenJoinModal={() => setIsJoinModalOpen(true)} />

      {/* Main Content Flow */}
      <main>
        {/* Section 01: Hero Section */}
        <HeroSection 
          onOpenWatchVideo={() => setIsVideoModalOpen(true)}
          onOpenJoinModal={() => setIsJoinModalOpen(true)}
        />

        {/* Section 02: THE ARENA (Video + Static End Image Transition) */}
        <SectionTwo />

        {/* Section 03: THE PATH */}
        <ThePathSection />

        {/* Section 05: Featured Programs */}
        <ProgramsSection 
          onOpenJoinModal={() => setIsJoinModalOpen(true)}
        />

        {/* Section 06: Master Coaches */}
        <CoachesSection 
          onOpenJoinModal={() => setIsJoinModalOpen(true)}
        />

        {/* Section 07: Pricing Tiers */}
        <PricingSection 
          onOpenJoinModal={() => setIsJoinModalOpen(true)}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Interactive Modals */}
      <VideoModal 
        isOpen={isVideoModalOpen} 
        onClose={() => setIsVideoModalOpen(false)} 
      />

      <JoinModal 
        isOpen={isJoinModalOpen} 
        onClose={() => setIsJoinModalOpen(false)} 
      />
    </div>
  );
}

export default App;
