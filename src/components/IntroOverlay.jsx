import React, { useEffect, useState } from 'react';

export default function IntroOverlay({ onIntroComplete }) {
  // Phases: 'fade-in' -> 'expanding' -> 'done'
  const [phase, setPhase] = useState('fade-in');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const expandTimer = setTimeout(() => {
      setPhase('expanding');
    }, 950);

    const completeTimer = setTimeout(() => {
      setPhase('done');
      onIntroComplete();
    }, 2050);

    return () => {
      clearTimeout(expandTimer);
      clearTimeout(completeTimer);
    };
  }, [onIntroComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`intro-overlay ${phase === 'expanding' ? 'is-expanding' : ''}`}
      aria-hidden="true"
    >
      {/* Blue circle behind logo that expands ease-in-out across viewport */}
      <div className={`intro-circle ${phase === 'expanding' ? 'expand' : ''}`} />

      {/* Centered Logo fading in */}
      <div className={`intro-logo-wrap ${phase === 'expanding' ? 'fade-out' : ''}`}>
        {!logoError ? (
          <img
            src="/logo.png"
            alt="HMZ-Softwares Logo"
            className="intro-logo-img"
            onError={() => setLogoError(true)}
          />
        ) : (
          <div className="intro-logo-fallback">
            <svg viewBox="0 0 80 80" className="fallback-svg">
              <rect x="6" y="6" width="68" height="68" rx="18" fill="var(--brand-blue)" />
              <path
                d="M22 25v30M22 40h16M38 25v30M46 25h12L46 55h12"
                stroke="#ffffff"
                strokeWidth="5.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </svg>
            <span>HMZ-Softwares</span>
          </div>
        )}
      </div>
    </div>
  );
}
