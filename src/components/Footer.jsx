import React from 'react';
import '../styles/Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-copy">© {year} Abdulhammed Mustapha. All rights reserved.</p>
        <p className="footer-love">Built with ❤️ in Lagos, Nigeria</p>
      </div>
    </footer>
  );
}

export default Footer;
