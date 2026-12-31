import React from 'react';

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
        <div className="section-center-head">
          <span className="section-eyebrow light">Our Promise</span>
          <h2 className="section-heading light">
            Built on Trust, Transparency &amp; Support
          </h2>
        </div>

        <div className="commitments-grid">
          {COMMITMENTS.map((item) => (
            <div key={item.badge} className="commitment-card">
              <span className="commitment-num">{item.badge}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
