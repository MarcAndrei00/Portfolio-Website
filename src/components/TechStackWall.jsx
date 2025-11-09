import React, { useEffect } from 'react';
import useReveal from '../hooks/useReveal.js';

export default function TechStackWall() {
  useReveal();
  useEffect(() => {
    // no-op; purely CSS animation
  }, []);
  return (
    <section id="stack" className="section stack-wall reveal">
      <div className="container">
        <header className="section-header">
          <h2>Tech Stack Wall</h2>
          <p className="lead">A playful 3D cube of favorite technologies.</p>
        </header>
        <div className="cube-scene">
          <div className="cube">
            <div className="face front">JS</div>
            <div className="face back">TS</div>
            <div className="face right">RE</div>
            <div className="face left">CSS</div>
            <div className="face top">HTML</div>
            <div className="face bottom">NODE</div>
          </div>
        </div>
      </div>
    </section>
  );
}
