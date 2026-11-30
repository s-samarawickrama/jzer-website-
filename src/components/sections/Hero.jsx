import React from 'react';

const Hero = () => {
  return (
    <section id="hero">
      <div className="hero-banner-wrap">
        <picture>
          <source media="(max-width: 1024px) and (orientation: portrait), (max-width: 768px)" srcSet="/hero-banner-mobile.jpg" />
          <img src="/hero-banner.jpg" alt="JZER Salon Hero" className="hero-banner-img" />
        </picture>
        <div className="hero-vignette-overlay"></div>
      </div>
      
      <div className="hero-header-brand">
        <img src="/jzer-logo-1.png" alt="JZER Salon Logo" className="hero-center-logo" />
      </div>

      <div className="hero-content-bottom">
        <div className="hero-slogan">JEWEL OF YOUR BEAUTY</div>
        <div className="cta-row">
          <a href="#services" className="btn-p">Explore Services</a>
          <a 
            href="https://wa.me/94781468851?text=Hello%20JZER%20Salon,%20I%20would%20like%20to%20book%20an%20appointment." 
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-g"
          >
            Book Your Experience
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
