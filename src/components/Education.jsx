import { GraduationCap } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: "B.Sc Computer Science",
      institution: "Sri Sai Chaithanya College",
      year: "2025",
      grade: "90%"
    },
    {
      degree: "Intermediate",
      institution: "Govt Junior College, Komarole",
      year: "2022",
      grade: "89%"
    },
    {
      degree: "SSC",
      institution: "K.G.B.V Rajupalem",
      year: "2020",
      grade: "98%"
    }
  ];

  return (
    <section id="education" className="container">
      <h2 className="section-title fade-in visible">Education</h2>
      
      <div className="education-list fade-in visible" style={{maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '2rem'}}>
        {educationData.map((edu, index) => (
          <div key={index} className="glass-card" style={{padding: '2rem'}}>
            <span className="timeline-year">{edu.year}</span>
            <h3 className="timeline-title" style={{display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px'}}>
              <GraduationCap size={24} color="#00E5FF" /> {edu.degree}
            </h3>
            <p className="timeline-subtitle" style={{fontSize: '1.1rem', marginTop: '5px'}}>{edu.institution}</p>
            <p className="timeline-grade" style={{marginTop: '10px', fontSize: '1.1rem'}}>Grade: {edu.grade}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;
