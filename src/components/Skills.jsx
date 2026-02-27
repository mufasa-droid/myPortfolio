import React, { useEffect, useState, useRef } from 'react';
import '../styles/Skills.css';

function Skills() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const skills = [
    { name: 'React.js',     level: 75, color: '#61DAFB' },
    { name: 'JavaScript',   level: 80, color: '#F7DF1E' },
    { name: 'Node.js',      level: 65, color: '#68A063' },
    { name: 'TypeScript',   level: 75, color: '#3178C6' },
    { name: 'Python',       level: 62, color: '#3776AB' },
    { name: 'UI/UX Design', level: 80, color: '#FF7262' },
  ];

  const techStack = [
    { name: 'Figma',      emoji: '🎨' },
    { name: 'VS Code',    emoji: '💻' },
    { name: 'Git',        emoji: '🌿' },
    { name: 'MongoDB',    emoji: '🍃' },
    { name: 'Postman',    emoji: '📮' },
    { name: 'Firebase',   emoji: '🔥' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => { if (sectionRef.current) observer.unobserve(sectionRef.current); };
  }, []);

  return (
    <section id="skills" className="skills-section" data-animate ref={sectionRef}>
      <div className="section-content">
        <p className="section-label">Tech Stack</p>
        <h2 className="section-heading">My Skills</h2>
        <div className="title-underline"></div>

        <div className="skills-layout">
          {/* Progress bars */}
          <div className="skills-bars">
            {skills.map((skill, i) => (
              <div
                key={i}
                className="skill-row"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <div className="skill-label-row">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>
                <div className="skill-track">
                  <div
                    className="skill-fill"
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%',
                      background: skill.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Tech stack tiles */}
          <div className="tech-stack-grid">
            <p className="tech-stack-label">Tools I Use</p>
            {techStack.map((t, i) => (
              <div key={i} className="tech-tile">
                <span className="tech-emoji">{t.emoji}</span>
                <span className="tech-name">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <hr className="section-divider" />
    </section>
  );
}

export default Skills;
