import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Resume.css';

function Resume() {
  return (
    <motion.div
      className="resume-container"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
    >
      <div className="resume-content">
        <motion.h2
          className="resume-title"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          My Resume
        </motion.h2>

        <motion.p
          className="resume-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Here’s a quick look at my journey so far. Click the button below to download the full resume.
        </motion.p>

        <motion.a
          href="/resume.pdf"
          download="Rahul_R_Resume.pdf"
          className="resume-btn"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          Download Resume
        </motion.a>

        <p className="resume-note">📌 Or <a href="https://drive.google.com" target="_blank" rel="noreferrer">view on Google Drive</a></p>
      </div>
    </motion.div>
  );
}

export default Resume;
