import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getProjectScreenshots } from '../utils/loadScreenshots';

export default function HeroSection({ heroReady }) {
  const rawProjects = useMemo(() => getProjectScreenshots(), []);

  const slides = useMemo(() => {
    if (rawProjects.length >= 4) return rawProjects;
    if (rawProjects.length === 0) return [];
    const doubled = [...rawProjects, ...rawProjects];
    return doubled.length < 4 ? [...doubled, ...rawProjects] : doubled;
  }, [rawProjects]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const heroRef = useRef(null);
  const mouseTarget = useRef({ x: 0, y: 0 });
  const mouseCurrent = useRef({ x: 0, y: 0 });
  const [mouseState, setMouseState] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!heroReady || isPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [heroReady, isPaused, slides.length]);

  useEffect(() => {
    let rafId;
    const update = () => {
      mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.08;
      mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.08;

      setMouseState({
        x: mouseCurrent.current.x,
        y: mouseCurrent.current.y,
      });
      rafId = requestAnimationFrame(update);
    };
    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    mouseTarget.current = { x: normX, y: normY };
  };

  const handleMouseLeave = () => {
    mouseTarget.current = { x: 0, y: 0 };
  };

  const total = slides.length;

  const getSlotRole = (index) => {
    if (index === activeIdx) return 'slot-focus';
    if (index === (activeIdx + 1) % total) return 'slot-upcoming';
    if (index === (activeIdx - 1 + total) % total) return 'slot-passed';
    if (index === (activeIdx + 2) % total) return 'slot-staged-left';
    return 'slot-hidden-right';
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero-section ${heroReady ? 'hero-ready' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Mouse-tracking radial spotlight */}
      <div
        className="hero-mouse-glow"
        style={{
          transform: `translate(${mouseState.x * 140}px, ${mouseState.y * 100}px)`,
        }}
      />

      {/* Mouse-tracked geometric background circles, lines & smaller elements */}
      <div className="hero-bg-decor" aria-hidden="true">
        <div
          className="bg-circle-outline hero-ring-lg"
          style={{
            transform: `translate3d(${mouseState.x * -28}px, ${mouseState.y * -20}px, 0)`,
          }}
        />
        <div
          className="bg-circle-outline bg-circle-dashed hero-ring-md"
          style={{
            transform: `translate3d(${mouseState.x * 36}px, ${mouseState.y * 24}px, 0)`,
          }}
        />
        <div
          className="bg-circle-outline hero-ring-sm"
          style={{
            transform: `translate3d(${mouseState.x * -45}px, ${mouseState.y * 30}px, 0)`,
          }}
        />
        <div
          className="bg-line-across hero-line-1"
          style={{
            transform: `rotate(-14deg) translate3d(${mouseState.x * 22}px, ${mouseState.y * 16}px, 0)`,
          }}
        />
        <div
          className="bg-line-across hero-line-2"
          style={{
            transform: `rotate(10deg) translate3d(${mouseState.x * -18}px, ${mouseState.y * -14}px, 0)`,
          }}
        />
        <div
          className="bg-line-vertical hero-line-3"
          style={{
            transform: `translate3d(${mouseState.x * 30}px, ${mouseState.y * -10}px, 0)`,
          }}
        />
        {/* Smaller floating geometric elements */}
        <span
          className="bg-plus hero-plus-1"
          style={{
            transform: `translate3d(${mouseState.x * 52}px, ${mouseState.y * 36}px, 0)`,
          }}
        />
        <span
          className="bg-plus hero-plus-2"
          style={{
            transform: `translate3d(${mouseState.x * -48}px, ${mouseState.y * -34}px, 0)`,
          }}
        />
        <span
          className="bg-dot hero-dot-1"
          style={{
            transform: `translate3d(${mouseState.x * 64}px, ${mouseState.y * -42}px, 0)`,
          }}
        />
        <span
          className="bg-dot hero-dot-2"
          style={{
            transform: `translate3d(${mouseState.x * -56}px, ${mouseState.y * 40}px, 0)`,
          }}
        />
        <span
          className="bg-mini-square hero-sq-1"
          style={{
            transform: `rotate(24deg) translate3d(${mouseState.x * 42}px, ${mouseState.y * 30}px, 0)`,
          }}
        />
      </div>

      {/* Top Hero Copy with staggered animations */}
      <div className="hero-header">
        <span className="hero-pill stagger-item stagger-1">
          Engineering Digital Excellence
        </span>
        <h1 className="hero-title stagger-item stagger-2">
          We Build Software That <span className="hero-title-accent">Scales.</span>
        </h1>
        <p className="hero-subtitle stagger-item stagger-3">
          From mobile apps to full-stack web platforms — crafted by{' '}
          <strong>HMZ-Softwares</strong> with precision, speed, and full ownership.
        </p>
      </div>

      {/* Carousel Stage */}
      <div
        className="carousel-stage stagger-item stagger-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* "Techs": moved higher, in FRONT of upcoming (Left, z:10), BEHIND in-focus (Center, z:30) */}
        <div
          className="hero-depth-word word-techs"
          style={{
            transform: `translate3d(${mouseState.x * -24}px, ${mouseState.y * -14}px, 0)`,
          }}
          aria-hidden="true"
        >
          Techs
        </div>

        {/* "Achieved": moved lower & outwards right, in FRONT of passed (Right, z:10), BEHIND in-focus (Center, z:30) */}
        <div
          className="hero-depth-word word-achieved"
          style={{
            transform: `translate3d(${mouseState.x * 24}px, ${mouseState.y * 14}px, 0)`,
          }}
          aria-hidden="true"
        >
          Achieved
        </div>

        {/* Laptop Screenshot Cards */}
        <div className="carousel-track">
          {slides.map((project, idx) => {
            const role = getSlotRole(idx);
            const isFocus = role === 'slot-focus';

            return (
              <div
                key={`${project.id}-${idx}`}
                className={`laptop-slide ${role}`}
                onClick={() => setActiveIdx(idx)}
                style={
                  isFocus
                    ? {
                        transform: `translate3d(0, 0, 0) scale(1) rotateX(${
                          mouseState.y * -4
                        }deg) rotateY(${mouseState.x * 6}deg)`,
                      }
                    : undefined
                }
              >
                <div className="laptop-frame">
                  <div className="laptop-camera-dot" />
                  <div className="laptop-screen">
                    <img
                      src={project.src}
                      alt={project.label}
                      loading="eager"
                      draggable="false"
                    />
                  </div>
                </div>
                <div className="laptop-base">
                  <div className="laptop-notch" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Carousel Controls & Dots */}
      <div className="carousel-controls stagger-item stagger-5">
        <button
          type="button"
          className="carousel-btn"
          onClick={() => setActiveIdx((prev) => (prev + 1) % total)}
          aria-label="Bring next screenshot from left"
        >
          <svg viewBox="0 0 24 24" className="btn-arrow-svg" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Next
        </button>

        <div className="carousel-dots">
          {rawProjects.map((proj, i) => (
            <button
              key={proj.id}
              type="button"
              className={`carousel-dot ${
                activeIdx % rawProjects.length === i ? 'active' : ''
              }`}
              onClick={() => setActiveIdx(i)}
              aria-label={`Show ${proj.fileName}`}
            />
          ))}
        </div>

        <button
          type="button"
          className="carousel-btn"
          onClick={() => setActiveIdx((prev) => (prev - 1 + total) % total)}
          aria-label="Previous screenshot"
        >
          Prev
          <svg viewBox="0 0 24 24" className="btn-arrow-svg" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
