import { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
  };

  return (
    <section id="contact" className="container" style={{marginTop: '6rem'}}>
      <h2 className="section-title fade-in visible">Let's Work Together</h2>
      
      <div className="contact-container fade-in visible">
        <div className="contact-info">
          <h3 className="contact-title">Get In Touch</h3>
          <p className="contact-desc">
            I'm currently looking for new opportunities. Whether you have a question, 
            a project proposal, or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="contact-details">
            <div className="contact-item fade-in visible">
              <div className="contact-icon"><Mail size={24} /></div>
              <div className="contact-text">
                <h4>Email</h4>
                <a href="mailto:punugotipavani@gmail.com" className="text-[#b0b0b0] hover:text-[#00E5FF]">punugotipavani@gmail.com</a>
              </div>
            </div>
            
            <div className="contact-item fade-in visible" style={{transitionDelay: '100ms'}}>
              <div className="contact-icon"><MapPin size={24} /></div>
              <div className="contact-text">
                <h4>Location</h4>
                <p>Hyderabad, India</p>
              </div>
            </div>
          </div>
          
          <div className="social-links mt-8">
            <a href="https://github.com/pavanipunugoti" target="_blank" rel="noreferrer" className="social-link">
              <FaGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/pavani-punugoti-b83339317/" target="_blank" rel="noreferrer" className="social-link">
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
        
        {isSubmitted ? (
          <div className="contact-form glass-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '3rem', textAlign: 'center' }}>
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(0, 229, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <span style={{ fontSize: '2rem' }}>✅</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#00E5FF' }}>Message Sent!</h3>
            <p className="text-[#b0b0b0]">Thank you for reaching out. I'll get back to you soon.</p>
          </div>
        ) : (
          <form className="contact-form glass-card" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" className="form-control" placeholder="Enter your name" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" className="form-control" placeholder="Enter your email" required />
            </div>
            
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" className="form-control" placeholder="Enter your message" required></textarea>
            </div>
            
            <button type="submit" className="btn btn-glow w-full">Send Message</button>
          </form>
        )}
      </div>
    </section>
  );
};

export default Contact;
