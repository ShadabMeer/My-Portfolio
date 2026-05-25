import React from 'react';
import { Code2, LayoutTemplate, Server, Database, Smartphone, Palette, Layers } from 'lucide-react';
import './About.css';

function About() {
  return (
    <div className="about-main-wrapper">
      {/* --- SECTION 1: ABOUT ME (OLD LAYOUT SAFE) --- */}
      <section id="about" className="about-section">
        <div className="about-container">
          <div className="about-content">
            
          </div>
        </div>
      </section>

      {/* --- SECTION 2: TECHNICAL SKILLS (NEW PREMIUM 4-COLUMN GRID) --- */}
      <section id="skills" className="skills-section">
        <h2 className="skills-main-title">Technical Skills</h2>
        
        <div className="skills-cards-container">
          
          {/* Card 1: Programming (Blue) */}
          <div className="skill-card card-blue">
            <div className="card-icon-wrapper">
              <Code2 size={28} />
            </div>
            <h3>Programming</h3>
            <ul>
              <li><span>&gt;</span> Python</li>
              <li><span>&gt;</span> JavaScript (ES6+)</li>
              <li><span>&gt;</span> TypeScript</li>
            </ul>
          </div>

          {/* Card 2: UI/UX Design (Green) */}
          <div className="skill-card card-green">
            <div className="card-icon-wrapper">
              <Palette size={28} />
            </div>
            <h3>UI/UX Design</h3>
            <ul>
              <li><span>&gt;</span> Figma </li>
              <li><span>&gt;</span> Wireframing & Prototyping</li>
              <li><span>&gt;</span> Design Systems</li>
            </ul>
          </div>

          {/* Card 3: Frontend Dev (Pink) */}
          <div className="skill-card card-pink">
            <div className="card-icon-wrapper">
              <LayoutTemplate size={28} />
            </div>
            <h3>Frontend Dev</h3>
            <ul>
              <li><span>&gt;</span> React.js</li>
              <li><span>&gt;</span> Tailwind CSS</li>
              <li><span>&gt;</span> HTML5 & CSS3 Grid</li>
            </ul>
          </div>

          {/* Card 4: Backend Dev (Purple) */}
          <div className="skill-card card-purple">
            <div className="card-icon-wrapper">
              <Server size={28} />
            </div>
            <h3>Backend Dev</h3>
            <ul>
              <li><span>&gt;</span> Node.js & Express</li>
              <li><span>&gt;</span> Python (Flask)</li>
              <li><span>&gt;</span> RESTful APIs</li>
            </ul>
          </div>

          {/* Card 5: Databases (Cyan) */}
          <div className="skill-card card-cyan">
            <div className="card-icon-wrapper">
              <Database size={28} />
            </div>
            <h3>Databases</h3>
            <ul>
              <li><span>&gt;</span> MongoDB</li>
              <li><span>&gt;</span> MySQL</li>
              <li><span>&gt;</span> PostgreSQL</li>
            </ul>
          </div>

          {/* Card 6: Tools & Platforms (Orange) */}
          <div className="skill-card card-orange">
            <div className="card-icon-wrapper">
              <Layers size={28} />
            </div>
            <h3>Tools & Platforms</h3>
            <ul>
              <li><span>&gt;</span> Git & GitHub</li>
              <li><span>&gt;</span> VS Code</li>
              <li><span>&gt;</span> Postman</li>
            </ul>
          </div>

          {/* Card 7: Core Concepts (Yellow) */}
          <div className="skill-card card-yellow">
            <div className="card-icon-wrapper">
              <Smartphone size={28} />
            </div>
            <h3>Core Concepts</h3>
            <ul>
              <li><span>&gt;</span> Responsive Design</li>
              <li><span>&gt;</span> Visual Hierarchy</li>
              <li><span>&gt;</span> User Experience (UX)</li>
            </ul>
          </div>

        </div>
      </section>
    </div>
  );
}

export default About;