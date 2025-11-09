import React from 'react';
import useReveal from '../hooks/useReveal.js';

const TIMELINE = [
  {
    type: 'Work',
    title: 'Frontend Developer',
    org: 'Acme Labs',
    date: '2023 — Present',
    details: 'Building modern web apps with React, driving design system adoption, and performance improvements.'
  },
  {
    type: 'Internship',
    title: 'Web Developer Intern',
    org: 'Pixel Studio',
    date: 'Summer 2022',
    details: 'Implemented landing pages, collaborated with designers, and automated build workflows.'
  },
  {
    type: 'Education',
    title: 'B.S. in Computer Science',
    org: 'State University',
    date: '2018 — 2022',
    details: 'Focused on human-computer interaction, data structures, and software engineering.'
  }
];

export default function Experience() {
  useReveal();
  return (
    <section id="experience" className="section experience reveal">
      <div className="container">
        <header className="section-header">
          <h2>Experience & Education</h2>
          <p className="lead">A snapshot of my journey so far.</p>
        </header>
        <ol className="timeline">
          {TIMELINE.map((item, idx) => (
            <li key={idx} className="timeline-item">
              <div className={`dot ${item.type.toLowerCase()}`} aria-hidden />
              <div className="time-card card">
                <div className="time-meta">
                  <span className="pill">{item.type}</span>
                  <span className="date">{item.date}</span>
                </div>
                <h3>{item.title}</h3>
                <p className="org">{item.org}</p>
                <p>{item.details}</p>
                <div className="achievements">
                  {item.type === 'Education' && <span className="badge t">🎓 Honors</span>}
                  {item.type === 'Work' && <span className="badge f">🏆 Top Performer</span>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
