import React from 'react';
import { Download, Eye } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="fade-in">
      <div className="container">
        <h2 className="section-title">
          My <span className="text-gradient">Resume</span>
        </h2>
        <div className="resume-container glass-card">
          <div className="resume-content">
            <div className="resume-image-container">
              <img src="/resume.png" alt="Resume Preview" className="resume-preview-img" />
            </div>
            <div className="resume-actions">
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Eye size={20} /> View Resume
              </a>
              <a href="/resume.pdf" download="Pavani_Resume.pdf" className="btn btn-glow">
                <Download size={20} /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
