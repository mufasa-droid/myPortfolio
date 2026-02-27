import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Skills from './components/Skills';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import './styles/global.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const container = document.getElementById('main-scroll');
    if (!container) return;

    const handleScroll = () => {
      setScrolled(container.scrollTop > 50);

      const sections = ['home', 'about', 'services', 'portfolio', 'skills', 'testimonials', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const idMap = {
      service: 'services',
      testimonial: 'testimonials',
    };
    const targetId = idMap[id] || id;
    const container = document.getElementById('main-scroll');
    const element = document.getElementById(targetId);
    if (container && element) {
      const top = element.offsetTop;
      container.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      <AnimatedBackground />

      <aside className="panel-left">
        <Hero scrollToSection={scrollToSection} />
      </aside>

      <main className="panel-middle" id="main-scroll">
        <About />
        <Services />
        <Portfolio />
        <Skills />
        <Testimonials />
        <Contact />
      </main>

      <aside className="panel-right">
        <Navbar
          scrolled={scrolled}
          activeSection={activeSection}
          scrollToSection={scrollToSection}
        />
      </aside>
    </div>
  );
}

export default App;
