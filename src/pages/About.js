import React from 'react';
import '../styles/About.css';
import profileImg from '../assests/profile.jpg'; // replace with your image


function About() {
  return (
    <section className="about-section">
      <div className="about-container" data-aos="fade-up">
  <div className="about-img" data-aos="zoom-in">
    <img src={profileImg} alt="Rahul R" />
  </div>
  <div className="about-text" data-aos="fade-in">
    <h2>About Me</h2>
    <p>
            Hi, I'm <strong>Rahul R</strong>, a passionate developer focused on creating
            beautiful, dynamic websites and apps. I love working with modern technologies like
            React, Node.js, and exploring animations and design that elevate user experiences.
          </p>
          <p>
            Currently pursuing B.Tech IT at Mailam Engineering College. I enjoy building
            interactive UIs, solving tech challenges, and learning every day.
          </p>
  </div>
</div>

    </section>
  );
}

export default About;
