import React from 'react';
import '../styles/Projects.css';

const projects = [
  {
    title: 'AgriBot AI',
    description: 'Smart agriculture platform using AI and automation for remote farm operations.',
    tech: 'React • Node.js • Firebase',
    link: 'https://github.com/rahulr/agribot',
  },
  {
    title: 'Diabetes Predictor',
    description: 'ML-based Streamlit app to predict diabetes risk from health parameters.',
    tech: 'Python • Streamlit • Scikit-learn',
    link: 'https://github.com/rahulr/diabetes-app',
  },
  {
    title: 'Event Booking UI',
    description: 'Frontend for an event booking system built with plain CSS and animations.',
    tech: 'React • HTML • CSS',
    link: 'https://github.com/rahulr/event-booking-ui',
  },
];

function Projects() {
  return (
    <section className="projects-container" id="projects">
      <h2 className="projects-title" data-aos="fade-up">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" data-aos="zoom-in" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="tech">{project.tech}</span>
            <a href={project.link} target="_blank" rel="noopener noreferrer">View Project →</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
