import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <h3>Rahul R</h3>
        <p>© {new Date().getFullYear()} All rights reserved.</p>

        {/* Optional nav links */}
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/about">About</a>
          <a href="/projects">Projects</a>
          <a href="/contact">Contact</a>
        </div>

        {/* Optional social icons (use if needed) */}
        {/* <div className="social-icons">
          <a href="https://github.com/yourusername" target="_blank">GitHub</a>
          <a href="https://linkedin.com/in/yourusername" target="_blank">LinkedIn</a>
        </div> */}
      </div>
    </footer>
  );
}

export default Footer;
