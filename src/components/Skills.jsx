import React from 'react';

function ProgressBar({ value }) {
  const safe = Math.max(0, Math.min(100, value));
  return (
    <div className="progress" role="progressbar" aria-valuenow={safe} aria-valuemin="0" aria-valuemax="100">
      <span className="progress-value" style={{ width: `${safe}%` }} />
    </div>
  );
}

function SkillItem({ name, level, abbr, tone = 'f' }) {
  return (
    <li className="skill-item">
      <span className={`badge ${tone}`} aria-hidden>{abbr || name.slice(0,2).toUpperCase()}</span>
      <div className="skill-meta">
        <div className="skill-name">{name}</div>
        <ProgressBar value={level} />
      </div>
    </li>
  );
}

export default function Skills() {
  const frontend = [
    { name: 'HTML', level: 95, abbr: 'HT' },
    { name: 'CSS', level: 90, abbr: 'CS' },
    { name: 'JavaScript', level: 88, abbr: 'JS' },
    { name: 'React', level: 86, abbr: 'RE' },
    { name: 'TypeScript', level: 75, abbr: 'TS' },
  ];

  const backend = [
    { name: 'Node.js', level: 80, abbr: 'NO' },
    { name: 'Express', level: 76, abbr: 'EX' },
    { name: 'PHP', level: 60, abbr: 'PH' },
    { name: 'MySQL', level: 65, abbr: 'MY' },
    { name: 'MongoDB', level: 62, abbr: 'MO' },
  ];

  const tools = [
    { name: 'Git', level: 85, abbr: 'GT' },
    { name: 'VS Code', level: 90, abbr: 'VS' },
    { name: 'Figma', level: 78, abbr: 'FG' },
    { name: 'Vite', level: 82, abbr: 'VI' },
    { name: 'Jest', level: 60, abbr: 'JE' },
  ];

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <header className="section-header">
          <h2>Skills</h2>
          <p className="lead">A quick snapshot of the tools and technologies I use.</p>
        </header>

        <div className="skills-grid">
          <article className="card">
            <header className="card-head">
              <span className="cat-icon">🎨</span>
              <h3>Frontend</h3>
            </header>
            <ul className="skills-list">
              {frontend.map(s => (
                <SkillItem key={s.name} name={s.name} level={s.level} abbr={s.abbr} tone="f" />
              ))}
            </ul>
          </article>

          <article className="card">
            <header className="card-head">
              <span className="cat-icon">⚙️</span>
              <h3>Backend</h3>
            </header>
            <ul className="skills-list">
              {backend.map(s => (
                <SkillItem key={s.name} name={s.name} level={s.level} abbr={s.abbr} tone="b" />
              ))}
            </ul>
          </article>

          <article className="card">
            <header className="card-head">
              <span className="cat-icon">🧰</span>
              <h3>Tools</h3>
            </header>
            <ul className="skills-list">
              {tools.map(s => (
                <SkillItem key={s.name} name={s.name} level={s.level} abbr={s.abbr} tone="t" />
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
