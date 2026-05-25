import React from 'react';
import './Project.css';
import rentalImg from '../Assets/rental.png';
import coffeeImg from '../Assets/coffee.png' 

function Project() {
  const projectData = [
    {
      id: 1,
      title: "Bike & Car Rental System",
      desc: "Developed a web-based car rental platform for final year project. Implemented booking and admin management features. Built using Visual Studio Code and deployed with XAMPP.",
      tech: ["HTML", "CSS", "Javascript", "Bootstrap", "MySQL", "XAMPP"],
      image: rentalImg, 
      liveLink: "#",
      codeLink: "#"
    },
    {
      id: 2,
      title: "Coffee Website",
      desc: "Developed a responsive and dynamic e-commerce web application for a premium coffee shop using Python and the Flask framework within Visual Studio Code. The platform features an interactive user interface for browsing catalog items, managing a virtual shopping cart, and seamlessly capturing customer orders.",
      tech: ["React.js", "Python", "Flask", "CSS Grid"],
      image: coffeeImg, 
      liveLink: "#",
      codeLink: "#"
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <h2 className="section-title">Featured Projects</h2>
      
      <div className="projects-row-container">
        {projectData.map((project, index) => (
          <div key={project.id} className={`project-row-card ${index % 2 !== 0 ? 'row-reverse' : ''}`}>
            
           <div className="project-row-visual">
              {project.image ? (
                <img src={project.image} alt={project.title} />
              ) : (
                <div className="no-img-placeholder">
                  <span>Project Visual</span>
                  <p style={{fontSize: '11px', margin: '5px 0 0 0', color: '#64748b'}}>(Image not added yet)</p>
                </div>
              )}
            </div>

            <div className="project-row-details">
              <h3 className="project-row-name">{project.title}</h3>
              <p className="project-row-desc">{project.desc}</p>
              
              <div className="project-row-tech">
                {project.tech.map((techName, i) => (
                  <span key={i} className="tech-row-tag">{techName}</span>
                ))}
              </div>

              <div className="project-links">
                <a href={project.liveLink} target="_blank" rel="noreferrer" className="live-demo">
                  View Live Demo <span className="arrow-icon">→</span>
                </a>
                
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Project;