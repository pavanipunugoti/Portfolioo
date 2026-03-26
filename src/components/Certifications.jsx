import { Award, Briefcase } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "Python Certificate",
      issuer: "Skill India Digital Hub",
      icon: <Award size={32} />
    },
    {
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte",
      icon: <Briefcase size={32} />
    },
    {
      title: "Full Stack Developer",
      issuer: "10000 Coders",
      icon: <Award size={32} />
    }
  ];

  return (
    <section id="certifications" className="container">
      <h2 className="section-title fade-in visible">Certifications</h2>
      
      <div className="certs-grid fade-in visible">
        {certifications.map((cert, index) => (
          <div key={index} className="cert-card glass-card">
            <div className="cert-icon shadow-[0_0_15px_rgba(0,229,255,0.3)]">
              {cert.icon}
            </div>
            <h3 className="cert-title text-[#00E5FF]">{cert.title}</h3>
            <p className="cert-issuer">{cert.issuer}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Certifications;
