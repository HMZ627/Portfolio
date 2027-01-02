import React, { useState } from 'react';

export default function Navbar({ heroReady }) {
  const [logoError, setLogoError] = useState(false);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${heroReady ? 'stagger-visible' : ''}`}>
      <a
        href="#hero"
        className="nav-brand"
        onClick={(e) => scrollToSection(e, 'hero')}
      >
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
        <a href="#hero" onClick={(e) => scrollToSection(e, 'hero')}>
          Projects
        </a>
        <a href="#services" onClick={(e) => scrollToSection(e, 'services')}>
          Services
        </a>
        <a href="#commitments" onClick={(e) => scrollToSection(e, 'commitments')}>
          Guarantee
        </a>
        <a
          href="#contact"
          className="nav-cta"
          onClick={(e) => scrollToSection(e, 'contact')}
        >
          Contact
        </a>
      </nav>
    </header>
  );
}
