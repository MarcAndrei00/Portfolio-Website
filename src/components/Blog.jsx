import React from 'react';
import useReveal from '../hooks/useReveal.js';

const POSTS = [
  { slug: 'improving-react-performance', title: 'Improving React Performance: Practical Steps', date: '2025-06-12', tags: ['React', 'Performance'], excerpt: 'Profiling components, avoiding unnecessary re-renders, and code-splitting strategies.' },
  { slug: 'design-system-lessons', title: 'Design System Lessons After 100 Components', date: '2025-02-04', tags: ['Design', 'Systems'], excerpt: 'Naming, documentation, and adoption patterns that worked.' },
  { slug: 'accessibility-quick-wins', title: 'Accessibility Quick Wins', date: '2024-11-29', tags: ['Accessibility', 'Frontend'], excerpt: 'Simple improvements that drastically enhance usability.' }
];

export default function Blog() {
  useReveal();
  return (
    <section id="blog" className="section blog reveal">
      <div className="container">
        <header className="section-header">
          <h2>Articles</h2>
          <p className="lead">Writing on development, design systems, and product craft.</p>
        </header>
        <div className="posts-grid">
          {POSTS.map(p => (
            <article key={p.slug} className="post-card card">
              <h3>{p.title}</h3>
              <p className="post-meta">{new Date(p.date).toLocaleDateString()} • {p.tags.join(', ')}</p>
              <p>{p.excerpt}</p>
              <a className="mini-btn" href={`#blog/${p.slug}`}>Read more</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
