import React, { useMemo, useState } from 'react';
import useReveal from '../hooks/useReveal.js';

const PROJECTS = [
  {
    id: 'p1',
    title: 'Design System Dashboard',
    category: 'Web Apps',
    stack: ['React', 'Vite', 'TypeScript', 'CSS Modules'],
    description: 'A modular dashboard showcasing a reusable component library and theme tokens.',
    image: '/projects/design-system.jpg',
    repo: 'https://github.com/example/design-system-dashboard',
    demo: '#',
  },
  {
    id: 'p2',
    title: 'Realtime Chat App',
    category: 'Systems',
    stack: ['Node.js', 'Socket.io', 'MongoDB', 'Express'],
    description: 'Lightweight realtime messaging with rooms, presence, and optimistic UI.',
    image: '/projects/chat-app.jpg',
    repo: 'https://github.com/example/realtime-chat',
    demo: '#',
  },
  {
    id: 'p3',
    title: 'Portfolio Redesign',
    category: 'Designs',
    stack: ['Figma', 'UI Guidelines'],
    description: 'High-fidelity layout explorations focused on readability and subtle motion.',
    image: '/projects/portfolio-redesign.jpg',
    repo: 'https://github.com/example/portfolio-redesign',
    demo: '#',
  },
  {
    id: 'p4',
    title: 'API Performance Monitor',
    category: 'Systems',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Chart.js'],
    description: 'Monitoring tool tracking endpoint latency and error rates with alerting hooks.',
    image: '/projects/api-monitor.jpg',
    repo: 'https://github.com/example/api-performance-monitor',
    demo: '#',
  }
];

const CATEGORIES = ['All', 'Web Apps', 'Designs', 'Systems'];

export default function Projects() {
  useReveal();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(null); // project for lightbox

  const filtered = useMemo(() => {
    const base = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(p => (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.stack.some(s => s.toLowerCase().includes(q))
    ));
  }, [filter, query]);

  return (
  <section id="projects" className="section projects reveal">
      <div className="container">
        <header className="section-header">
          <h2>Projects</h2>
          <p className="lead">Selected work spanning web apps, system tooling, and design explorations.</p>
        </header>
        <div className="filters" role="tablist" aria-label="Filter projects by category">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              role="tab"
              aria-selected={filter === cat}
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >{cat}</button>
          ))}
          <input
            type="search"
            className="project-search"
            placeholder="Search projects..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            aria-label="Search projects"
          />
        </div>
        <div className="projects-grid">
          {filtered.map(p => (
            <article key={p.id} className="project-card" onClick={() => setActive(p)}>
              <div className="thumb-wrapper">
                <img loading="lazy" src={p.image} alt={p.title + ' screenshot'} className="thumb" />
                <div className="thumb-overlay">
                  <span>View</span>
                </div>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="project-desc">{p.description}</p>
                <ul className="stack-list">
                  {p.stack.map(s => <li key={s}>{s}</li>)}
                </ul>
                <div className="links">
                  <a href={p.repo} target="_blank" rel="noopener noreferrer" className="mini-btn">GitHub</a>
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className="mini-btn ghost">Live</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {active && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={active.title} onClick={() => setActive(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="close-btn" aria-label="Close" onClick={() => setActive(null)}>×</button>
            <img src={active.image} alt={active.title + ' large preview'} className="lightbox-img" />
            <div className="lightbox-info">
              <h3>{active.title}</h3>
              <p>{active.description}</p>
              <p className="label">Tech Stack:</p>
              <ul className="stack-list inline">
                {active.stack.map(s => <li key={s}>{s}</li>)}
              </ul>
              <div className="links">
                <a href={active.repo} target="_blank" rel="noopener noreferrer" className="mini-btn">GitHub</a>
                <a href={active.demo} target="_blank" rel="noopener noreferrer" className="mini-btn ghost">Live Demo</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
