import React from 'react';
import { ReactTyped } from 'react-typed';
import '../styles/Home.css';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home-section" id="home">
      <div className="animated-bg"></div> {/* Animated background layer */}
      <div className="home-content" data-aos="fade-up">
        <h1>Hi, I'm <span>Rahul R</span></h1>

        <ReactTyped
          className="typing-text"
          strings={['React Developer', 'Frontend Designer', 'UI Enthusiast']}
          typeSpeed={60}
          backSpeed={40}
          loop
        />

        <p>I build responsive and dynamic web apps with great user experience.</p>

        <div className="home-buttons">
         <Link to="/projects" className="btn">View Projects</Link>
<Link to="/contact" className="btn btn-outline">Contact Me</Link>
        </div>
      </div>
    </section>
  );
}

export default Home;
