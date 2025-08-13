import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Skills.css';

const skills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React.js', level: 80 },
  { name: 'Node.js', level: 70 },
  { name: 'Python', level: 75 },
];

function Skills() {
  return (
    <motion.div
      className="skills-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="skills-title">My Skills</h2>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-bar"
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="skill-label">
              <span>{skill.name}</span>
              <span>{skill.level}%</span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${skill.level}%` }} />
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export default Skills;
