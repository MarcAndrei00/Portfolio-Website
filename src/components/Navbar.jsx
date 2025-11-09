import React from 'react';

export default function Navbar() {
  return (
    <header className="navbar">
      <nav className="nav-inner">
        <a href="#home" className="brand" aria-label="Go to home">MT</a>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#blog">Blog</a></li>
        </ul>
      </nav>
    </header>
  );
}
