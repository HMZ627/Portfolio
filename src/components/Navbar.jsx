import React, { useState } from 'react';

export default function Navbar({ heroReady }) {
  const [logoError, setLogoError] = useState(false);

  return (
    <header className={`navbar ${heroReady ? 'stagger-visible' : ''}`}>
      <a href="#hero" className="nav-brand">
        {!logoError ? (
          <img
            src="/logo.png"
            alt="HMZ-Softwares"
            className="nav-logo"
            onError={() => setLogoError(true)}
          />
        ) : (
          <span className="nav-badge">HMZ</span>
        )}
        <span className="nav-title">HMZ-Softwares</span>
      </a>

      <nav className="nav-links">
        <a href="#hero">Projects</a>
        <a href="#services">Services</a>
        <a href="#commitments">Guarantee</a>
        <a href="#contact" className="nav-cta">Contact</a>
      </nav>
    </header>
  );
}
