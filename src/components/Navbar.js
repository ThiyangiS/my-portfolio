import React from 'react';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-container">
        <div className="logo">DataScience</div>
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  );
}
