import React, { useState } from 'react';
import './HomeAbout.css';
import './Header.css';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'team', label: 'The team', href: '#team' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'upcoming', label: 'Upcoming events', href: '#upcoming' },
  { id: 'tenures', label: 'Tenures', href: '#tenures' },
  { id: 'photos', label: 'Photos', href: '#photos' },
  { id: 'game', label: 'Mini game', href: '#game' },
];

function Header({ activeTab = 'home', onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const logoSrc = `${process.env.PUBLIC_URL || ''}/assets/gdg-logo.svg`;

  const handleLinkClick = (e, targetId) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(targetId);
    }
  };

  return (
    <header className="nav" id="top">
      <a
        href="#top"
        className="brand"
        data-tab-target="home"
        aria-label="GDG on Campus RCPIT home"
        onClick={(e) => handleLinkClick(e, 'home')}
      >
        <img src={logoSrc} alt="Google Developer Groups On Campus · RCPIT, Shirpur" />
      </a>

      <button
        type="button"
        className="menu"
        aria-expanded={menuOpen}
        aria-controls="navlinks"
        onClick={() => setMenuOpen((open) => !open)}
      >
        Menu <span>☰</span>
      </button>

      <nav id="navlinks" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              data-tab-target={item.id}
              className={isActive ? 'active' : undefined}
              aria-current={isActive ? 'page' : undefined}
              onClick={(e) => handleLinkClick(e, item.id)}
            >
              {item.label}
            </a>
          );
        })}
      </nav>

      <a
        className="nav-join"
        href="#join"
        data-tab-target="join"
        onClick={(e) => handleLinkClick(e, 'join')}
      >
        Join the game <span>↗</span>
      </a>
    </header>
  );
}

export default Header;
