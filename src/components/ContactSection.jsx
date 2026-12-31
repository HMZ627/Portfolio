import React, { useState } from 'react';
import ScrollReveal from './ScrollReveal';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="contact-svg-icon" fill="none" stroke="url(#geminiStroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="url(#geminiStroke)" stroke="none" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="contact-svg-icon" fill="none" stroke="url(#geminiStroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="M3 7.5l9 6 9-6" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" className="contact-svg-icon" fill="none" stroke="url(#geminiStroke)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function ContactSection() {
  const [copied, setCopied] = useState('');

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(''), 1800);
  };

  return (
    <section id="contact" className="contact-section">
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="geminiStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4285f4" />
            <stop offset="50%" stopColor="#9b72cb" />
            <stop offset="100%" stopColor="#d96570" />
          </linearGradient>
        </defs>
      </svg>

      <div className="container">
        <ScrollReveal variant="up" delay={40}>
          <div className="section-center-head">
            <span className="gemini-sparkle-pill">Connect With HMZ-Softwares</span>
            <h2 className="section-heading light">
              Let&apos;s Launch Your Next{' '}
              <span className="gemini-text-gradient">Digital Product</span>
            </h2>
            <p className="contact-subtitle">
              Reach out directly via Instagram, Email, or Phone — available 24/7.
            </p>
          </div>
        </ScrollReveal>

        <div className="gemini-cards-grid">
          {/* Instagram */}
          <ScrollReveal variant="left" delay={100}>
            <a
              href="https://instagram.com/hmz_softwares"
              target="_blank"
              rel="noreferrer"
              className="gemini-card"
            >
              <div className="gemini-card-inner">
                <div className="gemini-card-top">
                  <InstagramIcon />
                  <span className="gemini-tag">Instagram</span>
                </div>
                <h3>@hmz_softwares</h3>
                <p>Follow our latest software launches, UI previews, and project reels.</p>
                <span className="gemini-action">Open Instagram &rarr;</span>
              </div>
            </a>
          </ScrollReveal>

          {/* Email */}
          <ScrollReveal variant="up" delay={210}>
            <div className="gemini-card">
              <div className="gemini-card-inner">
                <div className="gemini-card-top">
                  <EmailIcon />
                  <span className="gemini-tag">Email</span>
                </div>
                <h3>hmzaki9292@gmail.com</h3>
                <p>Send your project brief, feature scope, or quote request anytime.</p>
                <div className="gemini-action-row">
                  <a href="mailto:hmzaki9292@gmail.com" className="gemini-action">
                    Send Email &rarr;
                  </a>
                  <button
                    type="button"
                    className="gemini-copy-btn"
                    onClick={() => handleCopy('email', 'hmzaki9292@gmail.com')}
                  >
                    {copied === 'email' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Phone */}
          <ScrollReveal variant="right" delay={320}>
            <div className="gemini-card">
              <div className="gemini-card-inner">
                <div className="gemini-card-top">
                  <PhoneIcon />
                  <span className="gemini-tag">Phone / WhatsApp</span>
                </div>
                <h3>+92 314-4012872</h3>
                <p>Direct line for rapid consultations, project updates, and 24/7 support.</p>
                <div className="gemini-action-row">
                  <a href="tel:+923144012872" className="gemini-action">
                    Call Now &rarr;
                  </a>
                  <button
                    type="button"
                    className="gemini-copy-btn"
                    onClick={() => handleCopy('phone', '+92 314-4012872')}
                  >
                    {copied === 'phone' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <ScrollReveal variant="up" delay={200}>
          <footer className="site-footer">
            <p>&copy; {new Date().getFullYear()} HMZ-Softwares. All rights reserved.</p>
          </footer>
        </ScrollReveal>
      </div>
    </section>
  );
}
