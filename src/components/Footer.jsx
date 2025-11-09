import React, { useEffect, useState } from 'react';
import { getCounter, incrementCounter } from '../utils/metrics.js';

export default function Footer() {
  const [visits, setVisits] = useState(0);
  useEffect(() => {
    incrementCounter('visits');
    setVisits(getCounter('visits'));
  }, []);

  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <nav className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
          <a href="#blog">Blog</a>
        </nav>
        <div className="footer-socials">
          <a href="https://github.com/MarcAndrei00" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://www.instagram.com/marc.andrei123/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/marcandrei123" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
        <div className="foot-meta">
          <span>© {year} Marc Toledo</span>
          <span className="dot-sep">•</span>
          <span>Visits: {visits}</span>
        </div>
      </div>
    </footer>
  );
}
