import React from 'react';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2>Contact</h2>
        <div className="contact-grid">
          <div>
            <h4>Email</h4>
            <a href="mailto:student@example.com">student@example.com</a>
          </div>
          <div>
            <h4>LinkedIn</h4>
            <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">linkedin.com/in/yourprofile</a>
          </div>
          <div>
            <h4>GitHub</h4>
            <a href="https://github.com" target="_blank" rel="noreferrer">github.com/yourusername</a>
          </div>
        </div>
      </div>
    </section>
  );
}
