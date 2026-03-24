import { useEffect, useState } from 'react';
import { ChevronRight, Mail } from 'lucide-react';
import { FaReact, FaPython, FaDatabase, FaChartBar } from 'react-icons/fa';

const Hero = () => {
  const [roleText, setRoleText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const roles = ["Data Analyst", "Software Developer"];

  useEffect(() => {
    let ticker = setInterval(() => {
      tick();
    }, typingSpeed);

    return () => { clearInterval(ticker) };
  }, [roleText, isDeleting]);

  const tick = () => {
    let i = loopNum % roles.length;
    let fullText = roles[i];
    let updatedText = isDeleting ? fullText.substring(0, roleText.length - 1) : fullText.substring(0, roleText.length + 1);

    setRoleText(updatedText);

    if (isDeleting) {
      setTypingSpeed(prevSpeed => prevSpeed / 2);
    }

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setTypingSpeed(2000); // Pause at end
    } else if (isDeleting && updatedText === '') {
      setIsDeleting(false);
      setLoopNum(loopNum + 1);
      setTypingSpeed(150);
    }
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const top = element.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero container">
      <div className="hero-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', width: '100%' }}>
        <div className="hero-left fade-in visible" style={{ maxWidth: '800px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <span className="greeting">Welcome to my universe</span>
          <h1 className="hero-title">Hi, I'm <span className="text-gradient">Pavani</span></h1>
          <h2 className="hero-role">
            I am a <span className="typewriter-text">{roleText}</span>
          </h2>
          <p className="hero-desc">
            Detail-oriented Data Analyst and Software Developer with hands-on experience in data analysis, business intelligence, and web development. Skilled in Python, SQL, Power BI, Excel, and React.
          </p>
          <div className="hero-buttons" style={{ justifyContent: 'center' }}>
            <button className="btn btn-glow" onClick={() => scrollToSection('projects')}>
              Explore Work <ChevronRight size={18} />
            </button>
            <button className="btn btn-primary glass" onClick={() => scrollToSection('contact')}>
              <Mail size={18} /> Contact Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
