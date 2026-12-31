import React, { useCallback, useRef, useState } from 'react';
import IntroOverlay from './components/IntroOverlay';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import GlobeBackground from './components/GlobeBackground';
import CommitmentsSection from './components/CommitmentsSection';
import ContactSection from './components/ContactSection';

export default function App() {
  const [heroReady, setHeroReady] = useState(false);
  const [globeOffset, setGlobeOffset] = useState({ x: 0, y: 0 });
  const globeWrapperRef = useRef(null);

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true);
  }, []);

  const handleGlobeMouseMove = (e) => {
    if (!globeWrapperRef.current) return;
    const rect = globeWrapperRef.current.getBoundingClientRect();
    setGlobeOffset({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  return (
    <div className="app-shell">
      <IntroOverlay onIntroComplete={handleIntroComplete} />
      <Navbar heroReady={heroReady} />

      <main>
        <HeroSection heroReady={heroReady} />
        <ServicesSection />

        {/* Second-last & Last sections share the blurred Three.js Globe + geometric decor */}
        <div
          ref={globeWrapperRef}
          className="globe-sections-wrapper"
          onMouseMove={handleGlobeMouseMove}
          onMouseLeave={() => setGlobeOffset({ x: 0, y: 0 })}
        >
          <GlobeBackground />

          {/* Geometric background circles, lines & smaller elements for last 2 sections */}
          <div className="section-bg-decor dark-decor" aria-hidden="true">
            <div
              className="bg-circle-outline dark-ring-1"
              style={{ transform: `translate3d(${globeOffset.x * -26}px, ${globeOffset.y * -18}px, 0)` }}
            />
            <div
              className="bg-circle-outline bg-circle-dashed dark-ring-2"
              style={{ transform: `translate3d(${globeOffset.x * 30}px, ${globeOffset.y * 22}px, 0)` }}
            />
            <div
              className="bg-line-across dark-line-1"
              style={{ transform: `rotate(-11deg) translate3d(${globeOffset.x * 18}px, ${globeOffset.y * 12}px, 0)` }}
            />
            <div
              className="bg-line-across dark-line-2"
              style={{ transform: `rotate(8deg) translate3d(${globeOffset.x * -16}px, ${globeOffset.y * -10}px, 0)` }}
            />
            <span
              className="bg-plus dark-plus-1"
              style={{ transform: `translate3d(${globeOffset.x * 40}px, ${globeOffset.y * 28}px, 0)` }}
            />
            <span
              className="bg-dot dark-dot-1"
              style={{ transform: `translate3d(${globeOffset.x * -36}px, ${globeOffset.y * 30}px, 0)` }}
            />
            <span
              className="bg-mini-square dark-sq-1"
              style={{ transform: `rotate(20deg) translate3d(${globeOffset.x * 28}px, ${globeOffset.y * -24}px, 0)` }}
            />
          </div>

          <div className="globe-sections-foreground">
            <CommitmentsSection />
            <ContactSection />
          </div>
        </div>
      </main>
    </div>
  );
}
