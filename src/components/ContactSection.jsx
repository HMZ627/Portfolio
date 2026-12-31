import React, { useState } from 'react';

export default function ContactSection() {
  const [copied, setCopied] = useState('');

  const handleCopy = (label, value) => {
    navigator.clipboard?.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(''), 1800);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-center-head">
          <span className="gemini-sparkle-pill">✦ Connect With HMZ-Softwares</span>
          <h2 className="section-heading light">
            Let&apos;s Launch Your Next{' '}
            <span className="gemini-text-gradient">Digital Product</span>
          </h2>
          <p className="contact-subtitle">
            Reach out directly via Instagram, Email, or Phone — available 24/7.
          </p>
        </div>

        <div className="gemini-cards-grid">
          {/* Instagram */}
          <a
            href="https://instagram.com/hmz_softwares"
            target="_blank"
            rel="noreferrer"
            className="gemini-card"
          >
            <div className="gemini-card-inner">
              <div className="gemini-card-top">
                <span className="gemini-icon">✦</span>
                <span className="gemini-tag">Instagram</span>
              </div>
              <h3>@hmz_softwares</h3>
              <p>Follow our latest software launches, UI previews, and project reels.</p>
              <span className="gemini-action">Open Instagram →</span>
            </div>
          </a>

          {/* Email */}
          <div className="gemini-card">
            <div className="gemini-card-inner">
              <div className="gemini-card-top">
                <span className="gemini-icon">✦</span>
                <span className="gemini-tag">Email</span>
              </div>
              <h3>hmzaki9292@gmail.com</h3>
              <p>Send your project brief, feature scope, or quote request anytime.</p>
              <div className="gemini-action-row">
                <a href="mailto:hmzaki9292@gmail.com" className="gemini-action">
                  Send Email →
                </a>
                <button
                  type="button"
                  className="gemini-copy-btn"
                  onClick={() => handleCopy('email', 'hmzaki9292@gmail.com')}
                >
                  {copied === 'email' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>

          {/* Phone */}
          <div className="gemini-card">
            <div className="gemini-card-inner">
              <div className="gemini-card-top">
                <span className="gemini-icon">✦</span>
                <span className="gemini-tag">Phone / WhatsApp</span>
              </div>
              <h3>+92 314-4012872</h3>
              <p>Direct line for rapid consultations, project updates, and 24/7 support.</p>
              <div className="gemini-action-row">
                <a href="tel:+923144012872" className="gemini-action">
                  Call Now →
                </a>
                <button
                  type="button"
                  className="gemini-copy-btn"
                  onClick={() => handleCopy('phone', '+92 314-4012872')}
                >
                  {copied === 'phone' ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <footer className="site-footer">
          <p>© {new Date().getFullYear()} HMZ-Softwares. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
}
