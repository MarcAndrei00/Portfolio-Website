import React, { Suspense, lazy, useMemo } from 'react';
const Particles = lazy(() => import('./Particles.jsx'));
import useTypewriter from '../hooks/useTypewriter.js';

const ROLES = [
  'Frontend Developer',
  'Designer',
  'Innovator'
];

export default function Hero() {
  const text = useTypewriter(ROLES, { typingSpeed: 90, deletingSpeed: 45, pauseMs: 900 });
  const particleCount = useMemo(() => {
    if (typeof window === 'undefined') return 40;
    const w = window.innerWidth;
    if (w < 480) return 25;
    if (w < 900) return 40;
    return 60;
  }, []);

  return (
    <section id="home" className="hero">
      <Suspense fallback={null}>
        <Particles count={particleCount} />
      </Suspense>
      <div className="hero-content" role="banner">
        <div className="avatar" aria-hidden="true">
          {/* Optional: replace background-image via CSS var or add an <img> inside */}
        </div>
        <h1 className="headline">Hi, I’m <span className="accent">Marc Toledo</span> — A Web Developer &amp; Designer.</h1>
        <p className="subhead">
          <span className="typewriter">{text}</span>
          <span className="caret" aria-hidden>▌</span>
        </p>
        <div className="cta">
          <a className="btn primary" href="#contact">Hire Me</a>
          <a className="btn ghost" href="#projects">View My Work</a>
        </div>
      </div>
    </section>
  );
}
