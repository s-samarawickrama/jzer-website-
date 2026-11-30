import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="f-content">
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Back to top"
          style={{ display: 'inline-block', textDecoration: 'none', cursor: 'pointer' }}
        >
          <img src="/jzer-logo-1.png" alt="JZER" style={{ height: '48px', display: 'block', margin: '0 auto 10px' }} />
        </a>
        <p style={{ letterSpacing: '0.05em' }}>Jewel of Your Beauty</p>
        <div className="f-links">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>Home</a>
          <a href="#services">Services</a>
          <a href="#testi">Reviews</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="f-links" style={{ gap: '20px', marginBottom: '32px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="https://wa.me/94781468851?text=Hello%20JZER%20Salon,%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer">WhatsApp Booking</a>
          <a href="https://www.instagram.com/jzer_salon/" target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href="https://www.facebook.com/p/JZER-Salon-61583281833254/" target="_blank" rel="noopener noreferrer">Facebook</a>
          <a href="https://www.tiktok.com/@jzersalon" target="_blank" rel="noopener noreferrer">TikTok</a>
          <a href="https://www.google.com/maps/search/?api=1&query=JZER+Salon+Pepiliyana" target="_blank" rel="noopener noreferrer">Google Reviews (5.0 ★ · 70+)</a>
        </div>
        <div className="f-copy">© 2026 JZER. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;
