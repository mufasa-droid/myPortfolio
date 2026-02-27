import React, { useState } from 'react';
import { Code, Palette, Smartphone, Award, ChevronDown } from 'lucide-react';
import '../styles/Services.css';

function Services() {
  const [openIndex, setOpenIndex] = useState(0);

  const services = [
    {
      number: '01',
      icon: <Code size={22} />,
      title: 'Web Development',
      tags: ['React', 'Next.js', 'Node.js', 'WordPress'],
      description:
        'Building responsive and dynamic websites using modern technologies like React, Next.js, Node.js, and Wordpress. From landing pages to full-stack applications.',
    },
    {
      number: '02',
      icon: <Palette size={22} />,
      title: 'UI/UX Design',
      tags: ['Figma', 'Prototyping', 'Design Systems'],
      description:
        'Creating beautiful and intuitive user interfaces with a focus on user experience and modern design principles. Every pixel crafted with intention.',
    },
    {
      number: '03',
      icon: <Smartphone size={22} />,
      title: 'Mobile Apps',
      tags: ['React Native', 'Flutter', 'iOS', 'Android'],
      description:
        'Developing cross-platform mobile applications using React Native and Flutter. Fast, reliable, and beautiful apps for iOS and Android.',
    },
    {
      number: '04',
      icon: <Award size={22} />,
      title: 'Brand Identity',
      tags: ['Logo Design', 'Color Systems', 'Brand Guidelines'],
      description:
        'Crafting unique brand identities including logos, color schemes, typography, and comprehensive brand guidelines that tell your story.',
    },
  ];

  return (
    <section id="services" className="services-section" data-animate>
      <div className="section-content">
        <p className="section-label">What I Do</p>
        <h2 className="section-heading">My Services</h2>
        <div className="title-underline"></div>

        <div className="services-list">
          {services.map((service, index) => (
            <div
              key={index}
              className={`service-row ${openIndex === index ? 'open' : ''}`}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
            >
              <div className="service-row-header">
                <span className="service-num">{service.number}</span>
                <span className="service-row-icon">{service.icon}</span>
                <h3 className="service-row-title">{service.title}</h3>
                <div className="service-tags">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="service-tag">{tag}</span>
                  ))}
                </div>
                <span className="service-chevron">
                  <ChevronDown size={18} />
                </span>
              </div>

              {openIndex === index && (
                <div className="service-row-body">
                  <p>{service.description}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <hr className="section-divider" />
    </section>
  );
}

export default Services;
