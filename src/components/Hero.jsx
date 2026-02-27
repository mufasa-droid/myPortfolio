import React from 'react';
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import '../styles/Hero.css';

function Hero({ scrollToSection }) {
  return (
    <section id="home" className="hero-card">

      <div className="hero-badge">
        <span className="hero-badge-dot"></span>
        Available for projects
      </div>

      <div className="hero-avatar">
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
          alt="Abdulhammed Mustapha"
          className="hero-avatar-img"
        />
      </div>

      {/* Name / email / location */}
      <div className="hero-identity">
        <h1 className="hero-name">Abdulhammed<br />Mustapha</h1>
        <p className="hero-email">Abdulhammedmustapha@gmail.com</p>
        <p className="hero-location">
          <span className="hero-location-dot"></span>
          Based in Lagos, Nigeria
        </p>
      </div>

      {/* Social links */}
      <div className="hero-social">
        <a href="https://github.com" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
          <Github size={18} />
        </a>
        <a href="https://linkedin.com" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <Linkedin size={18} />
        </a>
        <a href="mailto:Abdulhammedmustapha@gmail.com" className="social-link" aria-label="Email">
          <Mail size={18} />
        </a>
        <a href="https://wa.me/2349157531916" className="social-link" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
          <FaWhatsapp size={18} />
        </a>
      </div>

      {/* CTA */}
      <button
        className="hero-cta"
        onClick={() => scrollToSection('contact')}
      >
        Get Started
        <ArrowRight size={16} />
      </button>

      {/* Local time / decorative */}
      <p className="hero-meta">Lagos, NG · GMT+1</p>
    </section>
  );
}

export default Hero;
