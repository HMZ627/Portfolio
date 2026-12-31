import React, { useEffect, useMemo, useRef, useState } from 'react';
import { getProjectScreenshots } from '../utils/loadScreenshots';

export default function HeroSection({ heroReady }) {
  const rawProjects = useMemo(() => getProjectScreenshots(), []);

  // Ensure at least 4 virtual slots so wrap-around happens off-stage invisibly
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

  // Auto-advance carousel
  useEffect(() => {
    if (!heroReady || isPaused || slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 3600);
    return () => clearInterval(interval);
  }, [heroReady, isPaused, slides.length]);

  // Smooth rAF mouse tracking interpolation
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
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2; // -1 to 1
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2; // -1 to 1
    mouseTarget.current = { x: normX, y: normY };
  };

  const handleMouseLeave = () => {
    mouseTarget.current = { x: 0, y: 0 };
  };

  const total = slides.length;

  const getSlotRole = (index) => {
    if (index === activeIdx) return 'slot-focus';
    if (index === (activeIdx + 1) % total) return 'slot-upcoming'; // Left side
    if (index === (activeIdx - 1 + total) % total) return 'slot-passed'; // Right side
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
        {/* "Techs": in FRONT of upcoming (Left, z:10), BEHIND in-focus (Center, z:30) */}
        <div
          className="hero-depth-word word-techs"
          style={{
            transform: `translate3d(${mouseState.x * -24}px, ${mouseState.y * -14}px, 0)`,
          }}
          aria-hidden="true"
        >
          Techs
        </div>

        {/* "Achieved": in FRONT of passed (Right, z:10), BEHIND in-focus (Center, z:30) */}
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
          &#8592; Next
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
          Prev &#8594;
        </button>
      </div>
    </section>
  );
}
