import React from 'react';

const skillGroups = [
  ['Python', 'SQL', 'JavaScript'],
  ['Machine Learning', 'Data Analysis'],
  ['Git', 'GitHub', 'VS Code'],
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skillGroups.flat().map((s) => (
            <span className="skill-chip" key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
