// src/App.jsx
import React, { useCallback, useState } from 'react';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import GlobeBackground from './components/GlobeBackground';
import CommitmentsSection from './components/CommitmentsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <div className="app-shell">
      <IntroOverlay onIntroComplete={handleIntroComplete} />
      <Navbar heroReady={heroReady} />

      <main>
        <HeroSection heroReady={heroReady} />
        <ServicesSection />

        {/* Second-last & Last sections share the blurred Three.js Globe background */}
        <div className="globe-sections-wrapper">
          <GlobeBackground />
          <div className="globe-sections-foreground">
            <CommitmentsSection />
            <ContactSection />
          </div>
        </div>
      </main>
    </div>
  );
}
