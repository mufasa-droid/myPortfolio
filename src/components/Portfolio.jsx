import React from 'react';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import '../styles/Portfolio.css';

function Portfolio() {
  const projects = [
    {
      title: 'E-Commerce Platform',
      category: 'Web Development',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      description: 'Full-stack e-commerce solution with payment integration and inventory management.',
      link: '#',
    },
    {
      title: 'Fitness Tracking App',
      category: 'Mobile Development',
      year: '2024',
      image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800&h=600&fit=crop',
      description: 'iOS and Android app for tracking workouts and nutrition with real-time analytics.',
      link: '#',
    },
    {
      title: 'Creative Agency Website',
      category: 'UI/UX Design',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      description: 'Modern, animated portfolio website showcasing creative work.',
      link: '#',
    },
    {
      title: 'Financial Dashboard',
      category: 'Web Development',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      description: 'Real-time financial analytics dashboard with data visualization.',
      link: '#',
    },
    {
      title: 'Restaurant Booking System',
      category: 'Full Stack',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop',
      description: 'Complete reservation system with table management and notifications.',
      link: '#',
    },
    {
      title: 'Social Media App',
      category: 'Mobile Development',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      description: 'Social networking platform with real-time messaging and content sharing.',
      link: '#',
    },
  ];

  return (
    <section id="portfolio" className="portfolio-section" data-animate>
      <div className="portfolio-marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array(8).fill('Available for project').map((t, i) => (
            <span key={i} className="marquee-word">{t} <span className="marquee-dot">✦</span></span>
          ))}
        </div>
      </div>

      <div className="section-content">
        <p className="section-label">Recent Projects</p>
        <h2 className="section-heading">My Portfolio</h2>
        <div className="title-underline"></div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div
              key={index}
              className="portfolio-card"
              data-animate
              style={{ animationDelay: `${index * 0.08}s` }}
            >
              <div className="portfolio-img-wrap">
                <img
                  src={project.image}
                  alt={project.title}
                  className="portfolio-img"
                />
                <div className="portfolio-overlay">
                  <a href={project.link} className="portfolio-view-btn" aria-label={`View ${project.title}`}>
                    <ArrowUpRight size={20} />
                  </a>
                </div>
              </div>

              <div className="portfolio-info">
                <div className="portfolio-meta">
                  <span className="portfolio-category">{project.category}</span>
                  <span className="portfolio-year">{project.year}</span>
                </div>
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-desc">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <hr className="section-divider" />
    </section>
  );
}

export default Portfolio;
