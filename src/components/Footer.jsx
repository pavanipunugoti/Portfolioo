import { ArrowUp, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-content fade-in visible">
          <h2 className="footer-name">
            <span className="logo-bracket">{'{'}</span> Pavani Punugoti <span className="logo-bracket">{'}'}</span>
          </h2>
          
          <div className="social-links">
            <a href="https://github.com/pavanipunugoti" target="_blank" rel="noreferrer" className="social-link">
              <FaGithub size={18} />
            </a>
            <a href="https://www.linkedin.com/in/pavani-punugoti-b83339317/" target="_blank" rel="noreferrer" className="social-link">
              <FaLinkedin size={18} />
            </a>
            <a href="mailto:punugotipavani@gmail.com" className="social-link">
              <Mail size={18} />
            </a>
          </div>
          
          <p className="copyright">
            &copy; {new Date().getFullYear()} Pavani Punugoti. All rights reserved.
          </p>
        </div>
      </div>
      
      <button className="scroll-top" onClick={scrollToTop} aria-label="Scroll to top">
        <ArrowUp size={24} />
      </button>
    </footer>
  );
};

export default Footer;
