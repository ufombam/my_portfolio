import React, { forwardRef, useState } from 'react';
import './Contact.css';

const Contact = forwardRef(({ x }, ref) => {
  const [status, setStatus] = useState('Send Message');
  const [state, setState] = useState({ name: '', email: '', message: '' });

  const encode = (data) =>
    Object.keys(data)
      .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(data[k]))
      .join('&');

  const handleChange = (e) => setState({ ...state, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: encode({ 'form-name': 'contact', ...state }),
    })
      .then(() => setStatus('Send Message'))
      .catch((err) => alert(err));
    setStatus('Send Message');
  };

  return (
    <div className="contact-section" ref={ref}>
      <div className="section-header pline">
        <span className="p-user">ufombam</span><span className="p-at">@</span>
        <span className="p-host">portfolio</span><span className="p-colon">:</span>
        <span className="p-path">~</span><span className="p-dollar">$</span>
        <span className="p-cmd"> ./contact.sh</span>
      </div>

      <div className="term-win contact-win">
        <div className="term-win-bar">
          <div className="term-dots">
            <span className="dot dot-r"></span>
            <span className="dot dot-y"></span>
            <span className="dot dot-g"></span>
          </div>
          <span className="term-win-title">contact.sh — ufombam@portfolio</span>
        </div>
        <div className="contact-body">
          <form
            onSubmit={handleSubmit}
            name="contact"
            method="POST"
            data-netlify="true"
          >
            <input type="hidden" name="form-name" value="contact" />
            <div className="form-row">
              <span className="form-prompt">$ Enter name:</span>
              <input
                type="text"
                name="name"
                value={state.name}
                onChange={handleChange}
                placeholder="Your name"
                required
              />
            </div>
            <div className="form-row">
              <span className="form-prompt">$ Enter email:</span>
              <input
                type="email"
                name="email"
                value={state.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="form-row">
              <span className="form-prompt">$ Enter message:</span>
              <textarea
                name="message"
                value={state.message}
                onChange={handleChange}
                placeholder="Hello Moses..."
                required
              />
            </div>
            <div className="form-row">
              <span className="form-prompt"></span>
              <button type="submit" className="submit-btn">
                $ {status}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="social-row">
        <a className="social-link" href="https://github.com/ufombam" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 496 512" xmlns="http://www.w3.org/2000/svg">
            <path d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8z"/>
          </svg>
          github/ufombam
        </a>
        <a className="social-link" href="https://www.linkedin.com/in/ufombam/" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.632 13.635h-2.37V9.922c0-.886-.018-2.025-1.234-2.025-1.235 0-1.424.964-1.424 1.96v3.778h-2.37V6H8.51V7.04h.03c.318-.6 1.092-1.233 2.247-1.233 2.4 0 2.845 1.58 2.845 3.637v4.188zM3.558 4.955c-.762 0-1.376-.617-1.376-1.377 0-.758.614-1.375 1.376-1.375.76 0 1.376.617 1.376 1.375 0 .76-.617 1.377-1.376 1.377zm1.188 8.68H2.37V6h2.376v7.635zM14.816 0H1.18C.528 0 0 .516 0 1.153v13.694C0 15.484.528 16 1.18 16h13.635c.652 0 1.185-.516 1.185-1.153V1.153C16 .516 15.467 0 14.815 0z"/>
          </svg>
          linkedin/ufombam
        </a>
        <a className="social-link" href="https://twitter.com/HamforrdUfombam" target="_blank" rel="noreferrer">
          <svg viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 3.038c-.59.26-1.22.437-1.885.517.677-.407 1.198-1.05 1.443-1.816-.634.375-1.337.648-2.085.795-.598-.638-1.45-1.036-2.396-1.036-1.812 0-3.282 1.468-3.282 3.28 0 .258.03.51.085.75C5.152 5.39 2.733 4.084 1.114 2.1.83 2.583.67 3.147.67 3.75c0 1.14.58 2.143 1.46 2.732-.538-.017-1.045-.165-1.487-.41v.04c0 1.59 1.13 2.918 2.633 3.22-.276.074-.566.114-.865.114-.21 0-.416-.02-.617-.058.418 1.304 1.63 2.253 3.067 2.28-1.124.88-2.54 1.404-4.077 1.404-.265 0-.526-.015-.783-.045 1.453.93 3.178 1.474 5.032 1.474 6.038 0 9.34-5 9.34-9.338 0-.143-.004-.284-.01-.425.64-.463 1.198-1.04 1.638-1.7z"/>
          </svg>
          twitter/ufombam
        </a>
      </div>

      <div className="footer-line">
        © 2026 Ufomba Moses · ufombam@gmail.com · Built with React
      </div>
    </div>
  );
});

export default Contact;
