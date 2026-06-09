import React from 'react';

const projects = [
  {
    title: 'Multi-Agent Study Planner',
    desc: 'A planner that uses multi-agent coordination to optimize study schedules and resource allocation for students.',
    tech: 'Python, Flask, React, ML',
  },
  {
    title: 'Smart VCampus Hub',
    desc: 'A campus services dashboard integrating attendance, announcements, and analytics for students and staff.',
    tech: 'React, Node.js, MongoDB',
  },
  {
    title: 'Matara City FC Ticketing System',
    desc: 'A digital ticketing platform for match attendance with secure payment and QR ticket validation.',
    tech: 'JavaScript, Express, PostgreSQL',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Projects</h2>
        <div className="project-list">
          {projects.map((p) => (
            <article className="project-card" key={p.title}>
              <h3>{p.title}</h3>
              <p className="project-desc">{p.desc}</p>
              <p className="project-tech"><strong>Tech:</strong> {p.tech}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
