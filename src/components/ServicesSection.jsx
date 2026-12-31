import React, { useState } from 'react';

const SERVICES = [
  {
    icon: '',
    title: 'Apps',
    desc: 'Fast, responsive cross-platform mobile and desktop applications engineered for smooth everyday performance.',
  },
  {
    icon: '',
    title: 'Static websites',
    desc: 'Ultra-fast portfolios, landing pages, and business showcases optimized for SEO and instant global delivery.',
  },
  {
    icon: '',
    title: 'Working backend websites',
    desc: 'Full-stack platforms with authentication, databases, admin dashboards, APIs, and scalable server logic.',
  },
  {
    icon: '',
    title: 'Invitation cards',
    desc: 'Interactive digital invitation cards and bespoke event microsites with animations, maps, and RSVP flows.',
  },
  {
    icon: '',
    title: 'And more',
    desc: 'Custom automation tools, UI/UX redesigns, cloud deployments, API integrations, and tailored software.',
  },
];

export default function ServicesSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="services" className="services-section">
      <div className="container">
        <div className="services-layout">
          {/* Left Column: self.png Portrait Card */}
          <div className="services-profile-col">
            <span className="section-eyebrow">Who Builds It</span>
            <h2 className="section-heading">
              Services crafted with <span>engineering precision</span>
            </h2>
            <p className="section-lead">
              At HMZ-Softwares, every line of code is written for speed, clarity,
              and long-term reliability.
            </p>

            <div className="self-card">
              <div className="self-image-wrap">
                {!imgError ? (
                  <img
                    src="/self.png"
                    alt="Founder of HMZ-Softwares"
                    className="self-img"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <div className="self-fallback">
                    <span>HMZ</span>
                    <small>Place public/self.png here</small>
                  </div>
                )}
              </div>
              <div className="self-meta">
                <h3>HMZ-Softwares</h3>
                <p>Software & Full-Stack Development</p>
              </div>
            </div>
          </div>

          {/* Right Column: Services Grid */}
          <div className="services-grid">
            {SERVICES.map((service, idx) => (
              <article
                key={service.title}
                className={`service-card ${
                  idx === SERVICES.length - 1 ? 'service-card-wide' : ''
                }`}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
