import React from 'react';
import { Download, ArrowRight } from 'lucide-react';
import '../styles/About.css';

function About() {
  const stats = [
    { number: '10+', label: 'Projects Completed' },
    { number: '20+', label: 'Happy Clients' },
    { number: '1+',  label: 'Years Experience' },
  ];

  // const playgroundImages = [

  //   'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=400&fit=crop',
  // ];

  return (
    <section id="about" className="about-section" data-animate>
      <div className="section-content">

        <p className="section-label">About Me</p>

        <h2 className="section-heading">
          Behind every great design is an <em>even greater story</em>
        </h2>

        <div className="about-body">
          <div className="about-text-col">
            <p className="about-paragraph">
              I'm a passionate developer with experience creating web and mobile applications.
              My journey in tech started with a curiosity about how things work, which evolved
              into a career dedicated to building exceptional digital products.
            </p>
            <p className="about-paragraph">
              I specialise in modern JavaScript frameworks, particularly React and Node.js,
              always exploring new technologies and methodologies. My approach combines technical
              expertise with creative problem-solving to deliver solutions that work beautifully.
            </p>

            <div className="about-stats">
              {stats.map((stat, i) => (
                <div key={i} className="stat-card">
                  <h3 className="stat-number">{stat.number}</h3>
                  <p className="stat-label">{stat.label}</p>
                </div>
              ))}
            </div>

            <button className="btn-primary about-cta">
              <Download size={16} />
              Download CV
            </button>
          </div>

          <div className="about-photos">
            {/* {playgroundImages.map((src, i) => (
              <div key={i} className={`about-photo about-photo-${i + 1}`}>
                <img src={src} alt={`Work sample ${i + 1}`} />
              </div>
            ))} */}
          </div>
        </div>
      </div>

      <hr className="section-divider" />
    </section>
  );
}

export default About;
