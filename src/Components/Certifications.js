import React from 'react';
import './Certifications.css';

// Saari 4 Certificate Images ko Assets se import kiya
import frontendImg from '../Assets/frontend.png';
import softwareImg from '../Assets/software.png';
import uxImg from '../Assets/ux.png';
import websiteImg from '../Assets/wesite.png';

function Certifications() {
  const certData = [
    {
      id: 1,
      // ➔ UPDATED: Skyscanner Details perfectly mapped from your certificate
      title: "Skyscanner Front-End Software Engineering Job Simulation",
      subtitle: "Front-End Software Engineering Virtual Experience",
      desc: "Completed practical tasks involving front-end architecture, including building and designing a responsive Backpack React Web App layout.",
      tags: ["React.js", "Front-End", "Backpack UI"],
      image: frontendImg,
      themeClass: "frontend-theme",
    },
    {
  id: 2, 
  title: "JPMorgan Chase & Co. Software Engineering Job Simulation",
  subtitle: "Software Engineering Virtual Experience",
  desc: "Completed practical engineering tasks including Project Setup, Kafka Integration, H2 Database config, and building robust REST API Controllers.",
  tags: ["Python", "REST API", "Backend"],
  image: softwareImg, 
  themeClass: "software-theme",
     },
   {
      id: 3,
      // ➔ NEW UPDATED: Lloyds Banking Group UX Certificate Details
      title: "Lloyds Banking Group UX Design Introduction Job Simulation",
      subtitle: "UX Design Virtual Experience",
      desc: "Conducted user research, survey designs, and comprehensive competitive analysis to understand user behavior and refine customer research strategy.",
      tags: ["UX Research", "User Analytics", "Survey Design", "UI/UX"],
      image: uxImg, 
      themeClass: "ux-theme",
    },
   {
      id: 4,
      // ➔ NEW UPDATED: The Website Makers Internship Details
      title: "The Website Makers Web Development Internship Program",
      subtitle: "Web Development Intern ",
      desc: "Successfully completed a comprehensive web development internship program, building industry-standard applications and focusing on clean-code practices.",
      tags: ["Web Development", "Frontend Architecture", "JavaScript"],
      image: websiteImg, 
      themeClass: "website-theme",
    }
  ];

  return (
    <section id="certifications" className="cert-section">
      <h2 className="cert-section-title">Certifications</h2>
      
      <div className="cert-grid-container">
        {certData.map((cert) => (
          <div key={cert.id} className="cert-card">
            
            {/* Certificate Top Image Frame */}
            <div className="cert-img-frame">
              {cert.image ? (
                <img src={cert.image} alt={cert.title} />
              ) : (
                <div className="cert-placeholder">
                  <span>Certificate Copy</span>
                </div>
              )}
            </div>

            {/* Certificate Details */}
            <div className="cert-details">
              <h3 className={`cert-title ${cert.themeClass}`}>{cert.title}</h3>
              <h4 className="cert-subtitle">{cert.subtitle}</h4>
              <p className="cert-desc">{cert.desc}</p>
              
              {/* Skill Badges */}
              <div className="cert-tags-wrapper">
                {cert.tags.map((tag, index) => (
                  <span key={index} className={`cert-tag-badge ${cert.themeClass}-tag`}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Certifications;