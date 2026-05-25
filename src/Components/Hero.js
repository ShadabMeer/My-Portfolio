import React from 'react';
import './Hero.css';
import profileImg from '../Assets/profile.jpeg'; 
function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <div className="hero-avatar-wrapper">
          <img src={profileImg} alt="Shadab" className="hero-avatar" />
        </div>

        <h1 className="hero-title">SHADAB.</h1>

        <h3 className="hero-subtitle">UI/UX Designer & Software Developer</h3>

        <p className="hero-desc">
          I build clean & minimalistic digital experiences, specializing in creating high-trust, 
          functional websites and applications.
        </p>

        <div className="hero-btn-container">
          <a href="#projects" className="hero-btn">View My Work</a>
        </div>
      </div>
    </section>
  );
}

export default Hero;