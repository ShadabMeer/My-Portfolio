import React from 'react';
import './Footer.css';

// ➔ IMPORT RESUME: Assets folder se sahi spelling ke sath resume import kiya
import shadabResume from '../Assets/shadab-meer-resume.pdf'; 

function Footer() {

  // ➔ FIXED: JavaScript smooth scroll trigger function jo page ko sabse upar bhej dega
  const scrollToTop = (e) => {
    e.preventDefault(); // Browser ke default link click jump ko rokne ke liye
    window.scrollTo({
      top: 0,
      behavior: 'smooth' // Isse page smoothly upar slide karega jahan aapki photo hai
    });
  };

  return (
    <footer className="footer-section">
      
      {/* --- RESUME DOWNLOAD SECTION --- */}
      <div className="resume-container">
        <h2 className="resume-title">Download <span>Resume</span></h2>
        
        <div className="resume-card">
          <div className="resume-info">
            <div className="doc-icon">
              {/* File Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
            </div>
            <div className="resume-text">
              <h3>My Resume</h3>
              <p>PDF format, Updated MAY 2026</p>
            </div>
          </div>
          
          {/* ➔ FIXED: href me imported local asset file framework lagaya jo download function handle karega */}
          <a href={shadabResume} download="Shadab_Meer_Resume.pdf" className="download-btn">
            Download CV 
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginLeft: '8px'}}>
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </a>
        </div>
      </div>

      {/* --- THREE COLUMNS LINKS SECTION --- */}
      <div className="footer-content">
        
        {/* Column 1: About Me */}
        <div className="footer-column about-col">
          <h3>About Me</h3>
          <p>
            IT professional focused on building clean, responsive, and user-friendly web experiences with HTML, CSS, and JavaScript. 
            I don’t just learn theory—I build and deploy multiple live, production projects, mastering real-world problem-solving, debugging and UX beyond tutorials. By actively leveraging 
            AI tools, I accelerate development, improve code quality, and experiment rapidly. Currently seeking opportunities to contribute, grow, and build meaningful digital products with a strong team.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div className="footer-column links-col">
          <h3>Quick Links</h3>
          <ul>
            {/* ➔ CHANGED: Added onClick handler here jo function ko run karega */}
            <li><a href="#home" onClick={scrollToTop}>‹ Home</a></li>
            <li><a href="#projects">‹ Projects</a></li>
            <li><a href="#skills">‹ Skills</a></li>
            <li><a href="#contact">‹ Contact</a></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div className="footer-column contact-col">
          <h3>Contact Info</h3>
          <ul>
            <li>
              <span className="icon">✉</span> 
              <a href="mailto:shadabmeer66@gmail.com">shadabmeer66@gmail.com</a>
            </li>
            <li>
              <span className="icon">🔗</span> 
              {/* ➔ FIXED: Added https:// so it routes to global internet instead of localhost layout */}
              <a href="https://www.linkedin.com/in/shadab-meer-8761082b6" target="_blank" rel="noreferrer">LinkedIn Profile</a>
            </li>
            <li>
              <span className="icon">💻</span> 
              <a href="https://github.com" target="_blank" rel="noreferrer">GitHub Profile</a>
            </li>
          </ul>
        </div>

      </div>

      {/* --- BOTTOM BAR --- */}
      <div className="footer-bottom">
        <p className="copyright">© 2026 Shadab. All rights reserved.</p>
        <div className="policy-links">
          <a href="#privacy">Privacy Policy</a>
          <span>•</span>
          <a href="#terms">Terms of Service</a>
        </div>
      </div>

    </footer>
  );
}

export default Footer;