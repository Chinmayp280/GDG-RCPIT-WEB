import React from 'react';
import './HomeAbout.css';

function About() {
  return (
    <section className="section about tab-panel tab-enter" id="about" data-tab="about">
      <div>
        <h2>
          Good games.
          <br />
          Better <em>builders.</em>
        </h2>
      </div>
      <div className="about-copy">
        <p>
          We&apos;re GDG on Campus at R. C. Patel Institute of Technology, Shirpur — a student
          community for people who love technology, design, and making things happen.
        </p>
        <p>
          From your first line of code to your next big idea, there&apos;s a place for you in this
          world.
        </p>
        <div className="chips">
          <span>Learn together</span>
          <span>Build real projects</span>
          <span>Meet your people</span>
        </div>
      </div>
      <svg className="about-icon" aria-hidden="true">
        <use href="#pipe" />
      </svg>
    </section>
  );
}

export default About;

