import React, { useEffect, useState } from 'react';
import useReveal from '../hooks/useReveal.js';

const QUOTES = [
  { name: 'Alex Rivera', role: 'Product Manager, Acme', text: 'Marc delivered beyond expectations — thoughtful UX and clean code.' , stars: 5 },
  { name: 'Jamie Lee', role: 'Designer, Pixel Studio', text: 'Great collaborator. Attention to detail and accessibility.', stars: 5 },
  { name: 'Taylor Kim', role: 'CTO, Startup.io', text: 'Fast, reliable, and communicative. Would work together again.', stars: 4 }
];

export default function Testimonials() {
  useReveal();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex(i => (i + 1) % QUOTES.length), 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="testimonials" className="section testimonials reveal">
      <div className="container">
        <header className="section-header">
          <h2>Testimonials</h2>
          <p className="lead">What clients and collaborators say.</p>
        </header>
        <div className="carousel">
          {QUOTES.map((q, i) => (
            <figure key={q.name} className={`slide ${i === index ? 'active' : ''}`} aria-hidden={i !== index}>
              <blockquote>“{q.text}”</blockquote>
              <figcaption>
                <div className="stars" aria-label={`${q.stars} star rating`}>
                  {Array.from({ length: 5 }).map((_, s) => (
                    <span key={s} className={`star ${s < q.stars ? 'on' : ''}`}>★</span>
                  ))}
                </div>
                <div className="who">{q.name} — <span className="role">{q.role}</span></div>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="carousel-controls">
          <button className="mini-btn" onClick={() => setIndex(i => (i - 1 + QUOTES.length) % QUOTES.length)} aria-label="Previous">‹</button>
          <button className="mini-btn" onClick={() => setIndex(i => (i + 1) % QUOTES.length)} aria-label="Next">›</button>
        </div>
      </div>
    </section>
  );
}
