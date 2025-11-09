import React, { useState } from 'react';
import useReveal from '../hooks/useReveal.js';
import { copyEmail } from '../utils/metrics.js';

export default function Contact() {
  useReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    // Placeholder: simulate send
    setTimeout(() => setStatus('Message sent (simulation). Replace with real endpoint or service.'), 800);
  };

  return (
    <section id="contact" className="section contact reveal">
      <div className="container">
        <header className="section-header">
          <h2>Contact</h2>
          <p className="lead">Let’s build something. Reach out via the form or socials below.</p>
        </header>
        <div className="contact-grid">
          <form className="contact-form card" onSubmit={handleSubmit} aria-label="Contact form">
            <label>
              <span>Name</span>
              <input name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="you@example.com" />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows="5" value={form.message} onChange={handleChange} required placeholder="Tell me about your project..." />
            </label>
            <button type="submit" className="btn primary">Send</button>
            {status && <p className="status" role="status">{status}</p>}
          </form>
          <div className="contact-info card">
            <h3>Reach me</h3>
            <p>Email: <button type="button" className="link-btn" onClick={() => copyEmail('toledomarcandrei1@gmail.com')}>toledomarcandrei1@gmail.com</button></p>
            <p>Phone: <a className="link-btn" href="tel:09638114198">09638114198</a></p>
            <ul className="socials">
              <li><a href="https://github.com/MarcAndrei00" target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href="https://www.instagram.com/marc.andrei123/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
              <li><a href="https://www.facebook.com/marcandrei123" target="_blank" rel="noopener noreferrer">Facebook</a></li>
            </ul>
            <div className="map-embed">
              {/* Optional: Replace src with real embedded map */}
              <iframe title="Map" loading="lazy" src="https://maps.google.com/maps?q=New%20York&t=&z=11&ie=UTF8&iwloc=&output=embed"></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
