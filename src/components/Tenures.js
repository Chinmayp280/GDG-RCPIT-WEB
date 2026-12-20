import React from 'react';
import { TeamSection } from './tenure/TeamSection';
import './HomeAbout.css';
import './tenure/Tenures.css';

function Tenures() {
  return (
    <section
      id="tenures"
      className="tenure-page tab-panel tab-enter"
      data-tab="tenures"
      aria-label="GDG Team and Tenure Leadership"
    >
      <header className="tenure-hero">
        <div className="tenure-hero-inner">
          <div className="tenure-club-pill">
            <span>★ GOOGLE DEVELOPER GROUPS (GDG) • TENURE 2026-27 ★</span>
          </div>
          <h1>GDG TEAM &amp; TENURE LEADERSHIP</h1>
          <p>
            Meet the GDG Members, Organizers, and Domain Heads driving our
            Google Developer Groups (GDG) journey this tenure.
          </p>
        </div>
      </header>

      <TeamSection />
    </section>
  );
}

export default Tenures;
