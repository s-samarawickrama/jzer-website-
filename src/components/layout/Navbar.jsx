import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleLogoClick = (e) => {
    e.preventDefault();
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <div 
        className={`mobile-nav-backdrop ${isOpen ? 'show' : ''}`} 
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <nav>
        <a 
          href="#" 
          onClick={handleLogoClick}
          aria-label="JZER Home - Back to top"
          style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', textDecoration: 'none' }}
        >
          <img src="/jzer-logo.svg" alt="JZER" style={{ height: '32px', display: 'block' }} />
        </a>
        
        <div className={`nav-links ${isOpen ? 'mobile-open' : ''}`}>
          <a href="#offers" className="nav-link-offers" onClick={() => setIsOpen(false)}>Offers</a>
          <a href="#founder" onClick={() => setIsOpen(false)}>Story</a>
          <a href="#services" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a>
          <a href="#testi" onClick={() => setIsOpen(false)}>Reviews</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>

        <div className="nav-actions">
          <a 
            href="https://wa.me/94781468851?text=Hello%20JZER%20Salon,%20I%20would%20like%20to%20book%20an%20appointment." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-book" 
            style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}
          >
            Book Now
          </a>
          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isOpen ? <X size={22} strokeWidth={2.4} color="#fff" /> : <Menu size={22} strokeWidth={2.4} color="#fff" />}
          </button>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
