import React from 'react';
import useReveal from '../hooks/useReveal.js';

const ITEMS = [
  { title: 'Google UX Design Certificate', year: '2024' },
  { title: 'Hackathon Winner — CityTech', year: '2023' },
  { title: 'AWS Certified Cloud Practitioner', year: '2022' },
];

export default function Achievements() {
  useReveal();
  return (
    <section id="achievements" className="section achievements reveal">
      <div className="container">
        <header className="section-header">
          <h2>Achievements</h2>
          <p className="lead">Certificates, awards, and notable milestones.</p>
        </header>
        <ul className="achievements-list">
          {ITEMS.map(i => (
            <li key={i.title} className="card achievement-item">
              <span className="badge t">🏅</span>
              <div>
                <h3>{i.title}</h3>
                <p className="org">{i.year}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
