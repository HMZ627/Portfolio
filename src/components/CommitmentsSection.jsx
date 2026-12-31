import React from 'react';
import ScrollReveal from './ScrollReveal';

const COMMITMENTS = [
  {
    badge: '01',
    title: '24/7 Service',
    text: 'Round-the-clock communication and support whenever your business needs urgent help, updates, or guidance.',
  },
  {
    badge: '02',
    title: "Full Client's Ownership of Project",
    text: 'You receive 100% ownership of the source code, repository, assets, and deployment — zero lock-in.',
  },
  {
    badge: '03',
    title: '1 Month Free Maintenance After Launch',
    text: 'Free maintenance for 1 month from launch for debugging and fixes. Adding extra features after launch is charged separately.',
  },
];

export default function CommitmentsSection() {
  return (
    <section id="commitments" className="commitments-section">
      <div className="container">
        <ScrollReveal variant="up" delay={40}>
          <div className="section-center-head">
            <span className="section-eyebrow light">Our Promise</span>
            <h2 className="section-heading light">
              Built on Trust, Transparency &amp; Support
            </h2>
          </div>
        </ScrollReveal>

        <div className="commitments-grid">
          {COMMITMENTS.map((item, idx) => (
            <ScrollReveal
              key={item.badge}
              variant={idx === 0 ? 'left' : idx === 2 ? 'right' : 'up'}
              delay={idx * 120}
            >
              <div className="commitment-card">
                <span className="commitment-num">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
