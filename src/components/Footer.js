import React from 'react';
import './HomeAbout.css';
import './Footer.css';

const SOCIALS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@gdg.rcpit',
    url: 'https://www.instagram.com/',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'GDG on Campus RCPIT',
    url: 'https://www.linkedin.com/',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Community',
    handle: 'Join WhatsApp',
    url: 'https://chat.whatsapp.com/',
  },
];

function SocialIcon({ id }) {
  if (id === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M8 10v7M8 7v.5M12 17v-4.2a2.3 2.3 0 0 1 4.6 0V17M12 10v7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (id === 'whatsapp') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M9.2 8.8c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.4.5c-.1.2-.1.3 0 .5.4.8 1.2 1.5 2 2 .2.1.3.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .7-.5 1.5-1.3 1.7-.9.2-2.2 0-3.7-.9-1.5-.9-2.8-2.3-3.4-3.8-.5-1.1-.4-2.1.1-2.8Z"
          fill="currentColor"
        />
      </svg>
    );
  }
  return null;
}

function Footer({ socials = SOCIALS, onBackToHome }) {
  const logoSrc = `${process.env.PUBLIC_URL || ''}/assets/gdg-logo.svg`;

  const handleBackHome = (e) => {
    if (onBackToHome) {
      e.preventDefault();
      onBackToHome();
    }
  };

  return (
    <footer>
      <div className="footer-logo">
        <img src={logoSrc} alt="Google Developer Groups On Campus RCPIT, Shirpur" />
      </div>

      <div>
        <strong>Made for the builders of RCPIT.</strong>
        <p>Student community website concept · Mario-inspired fan theme.</p>
      </div>

      <div className="footer-socials" id="footer-socials" aria-label="Community social links">
        {socials.map((s) => (
          <a
            key={s.id}
            className={`social-pill ${s.id}`}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label}: ${s.handle}`}
          >
            <SocialIcon id={s.id} />
            <span>{s.handle ? `${s.label} · ${s.handle}` : s.label}</span>
          </a>
        ))}
      </div>

      <a href="#top" className="top-link" data-tab-target="home" onClick={handleBackHome}>
        Back to home ↑
      </a>
    </footer>
  );
}

export default Footer;
