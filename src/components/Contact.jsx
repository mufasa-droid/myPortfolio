import React, { useState } from 'react';
import { Mail, Smartphone, Send, Github, Linkedin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import AlertToast from './AlertToast';
import '../styles/Contact.css';
import emailjs from "@emailjs/browser";

function Contact() {
  const [formData, setFormData]       = useState({ name: '', email: '', message: '' });
  const [toastStatus, setToastStatus] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  setToastStatus("loading");
  setToastMessage("");

  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        name: formData.name,
        email: formData.email,
        message: formData.message,
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

      setToastStatus("success");
      setToastMessage("I'll get back to you within 24 hours.");
      setFormData({ name: "", email: "", message: "" });

    } catch (err) {
      console.log("EmailJS error:", err);

      setToastStatus("error");
      setToastMessage("Message failed. Please try again or email me directly.");
    }
  };


  const handleToastClose = () => {
    setToastStatus(null);
    setToastMessage('');
  };

  return (
    <>
      <AlertToast status={toastStatus} message={toastMessage} onClose={handleToastClose} />

      <section id="contact" className="contact-section" data-animate>
        <div className="section-content">
          <p className="section-label">Get In Touch</p>
          <h2 className="section-heading">Contact <em>For Work</em></h2>
          <div className="title-underline"></div>

          <div className="contact-layout">


            <div className="contact-info">
              <h3 className="contact-info-heading">Contact Information</h3>

              <div className="contact-detail">
                <div className="contact-detail-icon"><Mail size={18} /></div>
                <div>
                  <p className="contact-detail-label">Email</p>
                  <a href="mailto:Abdulhammedmustapha@gmail.com" className="contact-detail-value">
                    Abdulhammedmustapha@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-detail">
                <div className="contact-detail-icon"><Smartphone size={18} /></div>
                <div>
                  <p className="contact-detail-label">Phone</p>
                  <a href="tel:+2349157531916" className="contact-detail-value">
                    +234 915 7531 916
                  </a>
                </div>
              </div>

              <div className="contact-socials">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="GitHub"><Github size={18} /></a>
                <a href="https://linkedin.com" target="_blank" rel="/in/abdulhammed-mustapha-37454634b" className="contact-social-btn" aria-label="LinkedIn"><Linkedin size={18} /></a>
                <a href="mailto:Abdulhammedmustapha@gmail.com" className="contact-social-btn" aria-label="Email"><Mail size={18} /></a>
                <a href="https://wa.me/2349157531916" target="_blank" rel="noopener noreferrer" className="contact-social-btn" aria-label="WhatsApp"><FaWhatsapp size={18} /></a>
              </div>
            </div>

            {/* Right: form */}
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-field">
                  <label className="form-label">Your Name</label>
                  <input type="text" name="name" className="form-input" placeholder="John Doe" value={formData.name} onChange={handleChange} required />
                </div>
                <div className="form-field">
                  <label className="form-label">Your Email</label>
                  <input type="email" name="email" className="form-input" placeholder="john@example.com" value={formData.email} onChange={handleChange} required />
                </div>
              </div>

              <div className="form-field">
                <label className="form-label">Message</label>
                <textarea name="message" className="form-input form-textarea" placeholder="Tell me about your project..." rows="5" value={formData.message} onChange={handleChange} required />
              </div>

              <button type="submit" className="btn-primary form-submit" disabled={toastStatus === 'loading'}>
                {toastStatus === 'loading' ? 'Sending…' : 'Send Message'}
                <Send size={16} />
              </button>
            </form>

          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
