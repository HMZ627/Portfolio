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
      mouseCurrent.current.x += (mouseTarget.current.x - mouseCurrent.current.x) * 0.11;
      mouseCurrent.current.y += (mouseTarget.current.y - mouseCurrent.current.y) * 0.11;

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

  const getMouseTiltStyle = (role) => {
    if (role === 'slot-focus') {
      // Tilts on whichever side the mouse goes + slight follow offset
      return {
        transform: `perspective(1200px) translate3d(${mouseState.x * 16}px, ${
          mouseState.y * 12
        }px, 0) rotateX(${mouseState.y * -7}deg) rotateY(${mouseState.x * 9}deg)`,
      };
    }
    if (role === 'slot-upcoming') {
      // Upcoming (left) also moves & tilts softly with mouse
      return {
        transform: `perspective(1200px) translate3d(${mouseState.x * 26}px, ${
          mouseState.y * 18
        }px, 0) rotateX(${mouseState.y * -4}deg) rotateY(${mouseState.x * 6}deg)`,
      };
    }
    if (role === 'slot-passed') {
      // Passed (right) also moves & tilts softly with mouse
      return {
        transform: `perspective(1200px) translate3d(${mouseState.x * -24}px, ${
          mouseState.y * 18
        }px, 0) rotateX(${mouseState.y * -4}deg) rotateY(${mouseState.x * 6}deg)`,
      };
    }
    return undefined;
  };

  const handleSlideClick = (idx, role, url) => {
    if (role === 'slot-focus') {
      if (url) {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
      return;
    }
    setActiveIdx(idx);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className={`hero-section ${heroReady ? 'hero-ready' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="hero-mouse-glow"
        style={{
          transform: `translate(${mouseState.x * 180}px, ${mouseState.y * 130}px)`,
        }}
      />

      {/* Geometric outlines strictly behind screenshots */}
      <div className="hero-bg-decor" aria-hidden="true">
        <div
          className="bg-circle-outline hero-ring-lg"
          style={{
            transform: `translate3d(${mouseState.x * -68}px, ${mouseState.y * -48}px, 0)`,
          }}
        />
        <div
          className="bg-circle-outline bg-circle-dashed hero-ring-md"
          style={{
            transform: `translate3d(${mouseState.x * 78}px, ${mouseState.y * 56}px, 0)`,
          }}
        />
        <div
          className="bg-circle-outline hero-ring-sm"
          style={{
            transform: `translate3d(${mouseState.x * -96}px, ${mouseState.y * 64}px, 0)`,
          }}
        />
        <div
          className="bg-circle-outline hero-ring-xs"
          style={{
            transform: `translate3d(${mouseState.x * 110}px, ${mouseState.y * -72}px, 0)`,
          }}
        />
        <div
          className="bg-circle-outline bg-circle-dashed hero-ring-center"
          style={{
            transform: `translate3d(${mouseState.x * -45}px, ${mouseState.y * 38}px, 0)`,
          }}
        />

        <div
          className="bg-rect-outline hero-rect-1"
          style={{
            transform: `rotate(-12deg) translate3d(${mouseState.x * 86}px, ${mouseState.y * -52}px, 0)`,
          }}
        />
        <div
          className="bg-rect-outline hero-rect-2"
          style={{
            transform: `rotate(16deg) translate3d(${mouseState.x * -82}px, ${mouseState.y * 58}px, 0)`,
          }}
        />
        <div
          className="bg-rect-outline bg-rect-dashed hero-rect-3"
          style={{
            transform: `rotate(8deg) translate3d(${mouseState.x * 64}px, ${mouseState.y * 48}px, 0)`,
          }}
        />

        <div
          className="bg-line-across hero-line-1"
          style={{
            transform: `rotate(-14deg) translate3d(${mouseState.x * 54}px, ${mouseState.y * 38}px, 0)`,
          }}
        />
        <div
          className="bg-line-across hero-line-2"
          style={{
            transform: `rotate(10deg) translate3d(${mouseState.x * -50}px, ${mouseState.y * -36}px, 0)`,
          }}
        />
        <div
          className="bg-line-vertical hero-line-3"
          style={{
            transform: `translate3d(${mouseState.x * 74}px, ${mouseState.y * -24}px, 0)`,
          }}
        />

        <span
          className="bg-plus hero-plus-1"
          style={{
            transform: `translate3d(${mouseState.x * 115}px, ${mouseState.y * 82}px, 0)`,
          }}
        />
        <span
          className="bg-plus hero-plus-2"
          style={{
            transform: `translate3d(${mouseState.x * -108}px, ${mouseState.y * -76}px, 0)`,
          }}
        />
        <span
          className="bg-dot hero-dot-1"
          style={{
            transform: `translate3d(${mouseState.x * 135}px, ${mouseState.y * -88}px, 0)`,
          }}
        />
        <span
          className="bg-dot hero-dot-2"
          style={{
            transform: `translate3d(${mouseState.x * -120}px, ${mouseState.y * 86}px, 0)`,
          }}
        />
        <span
          className="bg-mini-square hero-sq-1"
          style={{
            transform: `rotate(24deg) translate3d(${mouseState.x * 98}px, ${mouseState.y * 72}px, 0)`,
          }}
        />
      </div>

      {/* Hero Copy */}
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

      {/* Full-Width Carousel Stage so screenshots enter from LEFT edge & exit out RIGHT edge */}
      <div
        className="carousel-stage stagger-item stagger-4"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div
          className="hero-depth-word word-techs"
          style={{
            transform: `translate3d(${mouseState.x * -24}px, ${mouseState.y * -14}px, 0)`,
          }}
          aria-hidden="true"
        >
          Techs
        </div>

        <div
          className="hero-depth-word word-achieved"
          style={{
            transform: `translate3d(${mouseState.x * 24}px, ${mouseState.y * 14}px, 0)`,
          }}
          aria-hidden="true"
        >
          Achieved
        </div>

        <div className="carousel-track">
          {slides.map((project, idx) => {
            const role = getSlotRole(idx);
            const isFocus = role === 'slot-focus';

            return (
              <div
                key={`${project.id}-${idx}`}
                className={`screenshot-slot ${role}`}
                onClick={() => handleSlideClick(idx, role, project.url)}
              >
                <div
                  className="screenshot-tilt"
                  style={getMouseTiltStyle(role)}
                >
                  <div className="screenshot-box">
                    <img
                      src={project.src}
                      alt={project.label}
                      loading="eager"
                      draggable="false"
                    />
                    {isFocus && project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                        className="screenshot-visit-btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Visit Project
                        <svg viewBox="0 0 24 24" className="visit-arrow-svg" aria-hidden="true">
                          <path
                            d="M7 17L17 7M9 7h8v8"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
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
