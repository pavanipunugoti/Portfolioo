import { ExternalLink, Database, BarChart } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "SmartLearn",
      desc: "React Course Recommendation Platform to help users find the best courses.",
      features: [
        "Course listing",
        "Search & filtering",
        "React Router navigation"
      ],
      tech: ["React", "JS", "CSS"],
      live: "https://smartlearn-omega.vercel.app/",
      source: "https://github.com/pavanipunugoti"
    },
    {
      title: "IT Help Desk Ticketing System",
      desc: "Efficient ticketing system for managing IT requests and support issues.",
      features: [
        "Ticket creation",
        "Status tracking",
        "Dashboard"
      ],
      tech: ["React", "HTML", "CSS", "JS"],
      live: "https://itdeskp.vercel.app/",
      source: "https://github.com/pavanipunugoti"
    },
    {
      title: "Cafe Pre-Booking Website",
      desc: "An intuitive web application for customers to pre-order and book their cafe items.",
      features: [
        "Pre-order system",
        "Booking UI"
      ],
      tech: ["HTML", "CSS", "JS", "React"],
      live: "https://cafep.vercel.app/",
      source: "https://github.com/pavanipunugoti"
    },
    {
      title: "Retail Sales Performance Analysis",
      desc: "Comprehensive sales analysis dashboard built with Power BI.",
      features: [
        "Data cleaning & transformation",
        "10+ KPI dashboards",
        "Identified 60% profit categories"
      ],
      tech: ["Power BI", "SQL", "Excel"],
      live: "#",
      source: "https://github.com/pavanipunugoti"
    },
    {
      title: "Pricing Sensitivity Analysis",
      desc: "Data-driven pricing strategy to optimize profit margins.",
      features: [
        "Pricing scenario analysis (10–20%)",
        "Processed 1000+ records",
        "Improved profit margins by 8–12%"
      ],
      tech: ["SQL", "Excel", "Power BI"],
      live: "#",
      source: "https://github.com/pavanipunugoti"
    }
  ];

  return (
    <section id="projects" className="container">
      <h2 className="section-title fade-in visible">Featured Projects</h2>
      
      <div className="projects-container">
        {projects.map((project, index) => (
          <div key={index} className="project-row fade-in visible">
            <div className="project-info" style={{flex: project.live === '#' ? '1 1 100%' : '1'}}>
              <h3 className="project-title">{project.title}</h3>
              
              <div className="project-desc glass text-left">
                <p>{project.desc}</p>
                <div className="mt-4">
                  <h4 className="text-[#00E5FF] mb-2 font-semibold text-lg">Key Features:</h4>
                  <ul className="project-features">
                    {project.features.map((feature, i) => (
                      <li key={i} className="mb-2 text-[#b0b0b0]">
                        <span className="text-[#00E5FF] mr-2">→</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="project-tech" style={{display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '1.5rem'}}>
                {project.tech.map((tech, i) => (
                  <span key={i} style={{padding: '5px 15px', background: 'rgba(255,255,255,0.05)', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', color: '#9D00FF', fontFamily: 'monospace'}}>
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="project-links" style={{display: 'flex', gap: '15px'}}>
                {project.live !== "#" ? (
                  <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary glass">
                    <ExternalLink size={18} /> Live Preview
                  </a>
                ) : (
                  <button className="btn btn-secondary glass">
                    <Database size={18} /> Analytics Project
                  </button>
                )}
                <a href={project.source} target="_blank" rel="noreferrer" className="btn btn-secondary glass">
                  <FaGithub size={18} /> Source Code
                </a>
              </div>
            </div>
            
            {project.live !== "#" && (
              <div className="project-preview" style={{flex: '1', minHeight: '350px'}}>
                <a href={project.live} target="_blank" rel="noreferrer" className="project-preview-inner glass-card" style={{display: 'block', width: '100%', height: '100%', position: 'relative', overflow: 'hidden', padding: '1rem'}}>
                  <div style={{height: '30px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem'}}>
                    <div style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ff5f56'}}></div>
                    <div style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ffbd2e'}}></div>
                    <div style={{width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#27c93f'}}></div>
                  </div>
                  <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 'calc(100% - 50px)'}}>
                    <ExternalLink size={48} color="#00E5FF" style={{marginBottom: '1rem'}} />
                    <h3 style={{fontSize: '1.5rem', fontWeight: 'bold', color: 'white', marginBottom: '0.5rem'}}>{project.title}</h3>
                    <p style={{color: 'var(--text-secondary)'}}>Click anywhere to view live site</p>
                  </div>
                </a>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
