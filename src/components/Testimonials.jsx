import React, { useState } from 'react';
import '../styles/Testimonials.css';

function Testimonials() {
  const [active, setActive] = useState(0);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CEO, TechStart Inc.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      text: 'Working with this developer was an absolute pleasure. The attention to detail and commitment to quality exceeded our expectations. Much more than I expected.',
    },
    {
      name: 'Michael Chen',
      role: 'Product Manager, Digital Solutions',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      text: 'Exceptional work on our mobile app. The project was delivered on time and the code quality was outstanding. A little universe of inspiration where passion meets professionalism.',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Founder, Creative Studio',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      text: 'A true professional who understands both design and development. Our website looks amazing and performs flawlessly. This studio is on another level!',
    },
  ];

  const next = () => setActive(i => (i + 1) % testimonials.length);
  const prev = () => setActive(i => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="testimonials-section" data-animate>
      <div className="section-content">
        <p className="section-label">Client Reviews</p>
        <h2 className="section-heading">Testimonials</h2>
        <div className="title-underline"></div>

        <div className="testimonial-stage">
          {/* Big italic quote */}
          <blockquote className="testimonial-quote" key={active}>
            <span className="quote-mark">"</span>
            {testimonials[active].text}
            <span className="quote-mark">"</span>
          </blockquote>

          {/* Author row */}
          <div className="testimonial-author">
            <img
              src={testimonials[active].image}
              alt={testimonials[active].name}
              className="testimonial-avatar"
            />
            <div>
              <h4 className="testimonial-name">{testimonials[active].name}</h4>
              <p className="testimonial-role">{testimonials[active].role}</p>
            </div>
          </div>

          {/* Controls */}
          <div className="testimonial-controls">
            <button className="t-btn" onClick={prev} aria-label="Previous">‹</button>
            <div className="t-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`t-dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className="t-btn" onClick={next} aria-label="Next">›</button>
          </div>
        </div>
      </div>

      <hr className="section-divider" />
    </section>
  );
}

export default Testimonials;
