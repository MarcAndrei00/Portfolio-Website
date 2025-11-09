import React from 'react';
import { trackDownload } from '../utils/metrics.js';

export default function About() {
  const skills = {
    frontend: ['React', 'Vite', 'TypeScript', 'Next.js', 'Tailwind CSS', 'CSS Modules', 'HTML5/CSS3'],
    backend: ['Node.js', 'Express', 'REST APIs', 'GraphQL (basic)', 'MongoDB', 'PostgreSQL'],
    tools: ['Git & GitHub', 'VS Code', 'Jest', 'Vercel', 'Netlify', 'Figma']
  };

  const hobbies = [
    { title: 'Photography', desc: 'Chasing light and urban geometry.' },
    { title: 'Cycling', desc: 'Weekend rides to clear the mind.' },
    { title: 'Reading', desc: 'Design systems, psychology, sci‑fi.' },
  ];

  return (
    <section id="about" className="section about">
      <div className="container">
        <header className="section-header">
          <h2>About Me</h2>
          <p className="lead">Who I am, what I do, and what I care about.</p>
        </header>

        <div className="about-grid">
          <div className="about-bio card">
            <h3>Hi, I’m Marc.</h3>
            <p>
              I build thoughtful, performant web experiences. I enjoy turning complex problems into simple, beautiful interfaces
              — balancing clean code with visual craft. Lately, I’ve been focused on modern frontend stacks and design systems.
            </p>
            <p>
              I’m passionate about accessibility, maintainable architecture, and small UX details that make products delightful.
            </p>
            <div className="cta">
              <a className="btn primary" href="/resume.pdf" download onClick={() => trackDownload('resume.pdf')}>
                Download CV
              </a>
              <a className="btn ghost" href="#projects">View Projects</a>
            </div>
            <p className="hint">Place your resume file at <code>/public/resume.pdf</code> to enable the download.</p>
          </div>

          <div className="about-skills card">
            <h3>Skills Summary</h3>
            <div className="skills-columns">
              <div>
                <h4>Frontend</h4>
                <div className="tags">
                  {skills.frontend.map(s => <span className="tag" key={s}>{s}</span>)}
                </div>
              </div>
              <div>
                <h4>Backend</h4>
                <div className="tags">
                  {skills.backend.map(s => <span className="tag" key={s}>{s}</span>)}
                </div>
              </div>
              <div>
                <h4>Tools & Frameworks</h4>
                <div className="tags">
                  {skills.tools.map(s => <span className="tag" key={s}>{s}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-fun">
          <h3 className="center">On the personal side</h3>
          <div className="fun-grid">
            {hobbies.map((h) => (
              <div className="fun-card card" key={h.title}>
                <h4>{h.title}</h4>
                <p>{h.desc}</p>
              </div>
            ))}
            <div className="fun-card card quote">
              <blockquote>
                “Good design is as little design as possible.”
              </blockquote>
              <cite>— Dieter Rams</cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
