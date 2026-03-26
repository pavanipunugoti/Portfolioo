import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Download, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const navLinks = ['About', 'Skills', 'Projects', 'Contact'];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo cursor-pointer" onClick={() => scrollToSection('home')} style={{ flex: 1 }}>
          Portfolio
        </div>

        {/* Desktop Menu */}
        <ul className="nav-links" style={{ flex: 2, display: 'flex', justifyContent: 'center' }}>
          {navLinks.map((link) => (
            <li key={link}>
              <button 
                className="nav-link"
                style={{background: 'transparent', border: 'none', cursor: 'pointer', outline: 'none', fontFamily: 'inherit', fontSize: 'inherit'}}
                onClick={() => scrollToSection(link.toLowerCase())}
              >
                {link}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions flex items-center gap-4" style={{ flex: 1, justifyContent: 'flex-end' }}>
          <a href="/resume.pdf" download="resume.pdf" className="btn btn-glow">
            <Download size={18} />
            Resume
          </a>
          
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile Menu Dropdown - simple CSS implementation */}
      {mobileMenuOpen && (
        <div className="fixed top-[80px] left-0 w-full bg-[#060913]/95 backdrop-blur-md border-b border-[#ffffff1a] py-4 flex flex-col items-center gap-4 z-40 lg:hidden shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
          {navLinks.map((link) => (
            <button 
              key={link}
              className="nav-link"
              style={{background: 'transparent', border: 'none', cursor: 'pointer', outline: 'none', fontFamily: 'inherit', fontSize: '1.2rem', width: '100%', textAlign: 'center', padding: '10px 0'}}
              onClick={() => scrollToSection(link.toLowerCase())}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
