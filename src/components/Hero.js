import React from 'react';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-inner">
        <h1>Data Science Undergraduate</h1>
        <p className="subtitle">SLIIT University Student | Machine Learning & Data Analytics Enthusiast</p>
        <div className="hero-cta">
          <a className="btn primary" href="#projects">View Projects</a>
          <a className="btn outline" href="/resume.pdf" target="_blank" rel="noreferrer">Download CV</a>
          <a className="btn" href="#contact">Contact Me</a>
        </div>
      </div>
    </section>
  );
}
