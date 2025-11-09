import React from 'react';
import useReveal from '../hooks/useReveal.js';

const PLANS = [
  { name: 'Starter', price: '$499+', items: ['1-page site', 'Responsive design', 'Basic SEO'], cta: '#contact' },
  { name: 'Pro', price: '$1,499+', items: ['Multi-page site', 'CMS/Blog', 'Performance & SEO'], cta: '#contact' },
  { name: 'Custom', price: 'Let’s talk', items: ['Web app', 'API integration', 'Design system'], cta: '#contact' },
];

export default function Services() {
  useReveal();
  return (
    <section id="services" className="section services reveal">
      <div className="container">
        <header className="section-header">
          <h2>Services</h2>
          <p className="lead">I help teams and founders ship clean, performant experiences.</p>
        </header>
        <div className="services-grid">
          {PLANS.map(p => (
            <article className="card plan" key={p.name}>
              <h3>{p.name}</h3>
              <div className="price">{p.price}</div>
              <ul className="plan-list">
                {p.items.map(i => <li key={i}>{i}</li>)}
              </ul>
              <a className="btn primary" href={p.cta}>Get started</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
