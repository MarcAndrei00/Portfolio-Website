import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
const Projects = lazy(() => import('./components/Projects.jsx'));
const Experience = lazy(() => import('./components/Experience.jsx'));
const Services = lazy(() => import('./components/Services.jsx'));
const Testimonials = lazy(() => import('./components/Testimonials.jsx'));
const Contact = lazy(() => import('./components/Contact.jsx'));
const Blog = lazy(() => import('./components/Blog.jsx'));
const Achievements = lazy(() => import('./components/Achievements.jsx'));
const TechStackWall = lazy(() => import('./components/TechStackWall.jsx'));
const Footer = lazy(() => import('./components/Footer.jsx'));
import ThemeToggle from './components/ThemeToggle.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main id="main" aria-label="Main content">
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={<div className="section center loading">Loading projects…</div>}>
          <Projects />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading experience…</div>}>
          <Experience />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading services…</div>}>
          <Services />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading testimonials…</div>}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading achievements…</div>}>
          <Achievements />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading tech stack…</div>}>
          <TechStackWall />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading blog…</div>}>
          <Blog />
        </Suspense>
        <Suspense fallback={<div className="section center loading">Loading contact…</div>}>
          <Contact />
        </Suspense>
      </main>
      <ThemeToggle />
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
