import { Terminal } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="container">
      <h2 className="section-title fade-in visible">About Me</h2>
      
      <div className="about-content" style={{display: 'block', textAlign: 'center', maxWidth: '800px', margin: '0 auto'}}>
        <div className="about-text fade-in visible">
          <p style={{fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--text-secondary)'}}>
            I am a detail-oriented Data Analyst and Software Developer with experience in KPI modeling, 
            dashboard development, and full-stack applications. I have a strong ability to convert data into 
            actionable insights.
          </p>
          <p style={{fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-secondary)'}}>
            I thrive at the intersection of data and development, leveraging analytical thinking to 
            build efficient systems and solve complex problems. Currently, I am open to work and looking for new opportunities to leverage my dual background.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
