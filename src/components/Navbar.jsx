import React, { useState } from 'react';
import { Menu, X, Home, User, Briefcase, Layers, Code, MessageSquare, Mail } from 'lucide-react';
import '../styles/Navbar.css';

function Navbar({ scrolled, activeSection, scrollToSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { title: 'Home',         id: 'home',         icon: <Home         size={18} /> },
    { title: 'About',        id: 'about',         icon: <User         size={18} /> },
    { title: 'Services',     id: 'service',       icon: <Briefcase    size={18} /> },
    { title: 'Portfolio',    id: 'portfolio',     icon: <Layers       size={18} /> },
    { title: 'Skills',       id: 'skills',        icon: <Code         size={18} /> },
    { title: 'Testimonials', id: 'testimonial',   icon: <MessageSquare size={18} /> },
    { title: 'Contact',      id: 'contact',       icon: <Mail         size={18} /> },
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
    setMenuOpen(false);
  };

  return (
    <>
      <nav className={`navbar-pill ${scrolled ? 'scrolled' : ''}`}>
        <ul className="pill-menu">
          {menuItems.map(item => (
            <li key={item.id} className="pill-item">
              <a
                href={`#${item.id}`}
                onClick={e => handleClick(e, item.id)}
                className={`pill-link ${activeSection === item.id || (item.id === 'service' && activeSection === 'services') || (item.id === 'testimonial' && activeSection === 'testimonials') ? 'active' : ''}`}
                aria-label={item.title}
              >
                <span className="pill-icon">{item.icon}</span>
                <span className="pill-tooltip">{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>

      {menuOpen && (
        <div className="mobile-nav-drawer">
          {menuItems.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={e => handleClick(e, item.id)}
              className={`mobile-nav-item ${activeSection === item.id ? 'active' : ''}`}
            >
              {item.icon}
              {item.title}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

export default Navbar;
