import React, { useRef, useState } from 'react';
import ScrollReveal from './ScrollReveal';

const SERVICES = [
  {
    key: 'apps',
    title: 'Apps',
    desc: 'Fast, responsive cross-platform mobile and desktop applications engineered for smooth everyday performance.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
        <line x1="10" y1="18" x2="14" y2="18" />
      </svg>
    ),
  },
  {
    key: 'static',
    title: 'Static websites',
    desc: 'Ultra-fast portfolios, landing pages, and business showcases optimized for SEO and instant global delivery.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="16" rx="2.5" />
        <line x1="3" y1="9" x2="21" y2="9" />
        <path d="M13 12.5l-2 3h3l-2 3" />
      </svg>
    ),
  },
  {
    key: 'backend',
    title: 'Working backend websites',
    desc: 'Full-stack platforms with authentication, databases, admin dashboards, APIs, and scalable server logic.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5.5" rx="8" ry="3" />
        <path d="M4 5.5v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
        <path d="M4 11.5v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
  },
  {
    key: 'cards',
    title: 'Invitation cards',
    desc: 'Interactive digital invitation cards and bespoke event microsites with animations, maps, and RSVP flows.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="M3 7.5l9 6 9-6" />
      </svg>
    ),
  },
  {
    key: 'more',
    title: 'And more',
    desc: 'Custom automation tools, UI/UX redesigns, cloud deployments, API integrations, and tailored software.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="14" y1="4" x2="10" y2="20" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const [imgError, setImgError] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setOffset({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="services-section"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
    >
      <div className="section-bg-decor light-decor" aria-hidden="true">
        <div
          className="bg-circle-outline services-ring-1"
          style={{ transform: `translate3d(${offset.x * -32}px, ${offset.y * -24}px, 0)` }}
        />
        <div
          className="bg-circle-outline bg-circle-dashed services-ring-2"
          style={{ transform: `translate3d(${offset.x * 36}px, ${offset.y * 26}px, 0)` }}
        />
        <div
          className="bg-circle-outline services-ring-3"
          style={{ transform: `translate3d(${offset.x * -44}px, ${offset.y * 30}px, 0)` }}
        />
        <div
          className="bg-rect-outline services-rect-1"
          style={{ transform: `rotate(14deg) translate3d(${offset.x * 40}px, ${offset.y * -28}px, 0)` }}
        />
        <div
          className="bg-line-across services-line-1"
          style={{ transform: `rotate(-8deg) translate3d(${offset.x * 24}px, ${offset.y * 16}px, 0)` }}
        />
        <div
          className="bg-line-across services-line-2"
          style={{ transform: `rotate(12deg) translate3d(${offset.x * -22}px, ${offset.y * -18}px, 0)` }}
        />
        <span
          className="bg-plus services-plus-1"
          style={{ transform: `translate3d(${offset.x * 48}px, ${offset.y * 34}px, 0)` }}
        />
        <span
          className="bg-dot services-dot-1"
          style={{ transform: `translate3d(${offset.x * -42}px, ${offset.y * 36}px, 0)` }}
        />
        <span
          className="bg-mini-square services-sq-1"
          style={{ transform: `rotate(18deg) translate3d(${offset.x * 34}px, ${offset.y * -30}px, 0)` }}
        />
      </div>

      <div className="container section-content-layer">
        <div className="services-layout">
          <div className="services-profile-col">
            <ScrollReveal variant="left" delay={40}>
              <span className="section-eyebrow">Who Builds It</span>
              <h2 className="section-heading">
                Services crafted with <span>engineering precision</span>
              </h2>
              <p className="section-lead">
                At HMZ-Softwares, every line of code is written for speed, clarity,
                and long-term reliability.
              </p>
            </ScrollReveal>

            <ScrollReveal variant="left" delay={180}>
              <div className="self-card">
                <div className="self-image-wrap">
                  {!imgError ? (
                    <img
                      src="/self.png"
                      alt="M.Zaki - HMZ-Softwares"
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
                  <h3 className="self-owner-name">M.Zaki</h3>
                  <p className="self-company-name">HMZ-Softwares</p>
                  <p className="self-role-desc">Software &amp; Full-Stack Development</p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          <div className="services-grid">
            {SERVICES.map((service, idx) => (
              <ScrollReveal
                key={service.key}
                variant={idx % 2 === 0 ? 'up' : 'right'}
                delay={idx * 95}
                className={idx === SERVICES.length - 1 ? 'service-card-wide' : ''}
              >
                <article className="service-card">
                  <div className="service-icon-box" aria-hidden="true">
                    {service.icon}
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
