import React from 'react';

const FounderStory = () => {
  return (
    <section id="founder">
      <div className="founder-g">
        <img
          src="/snow-cap-left.png"
          alt=""
          className="snow-cap snow-cap-founder"
          aria-hidden="true"
        />
        <img
          src="/snow-cap-wisp.png"
          alt=""
          className="snow-cap snow-cap-founder-wisp"
          aria-hidden="true"
        />
        <div className="founder-img-wrapper">
          <img 
            src="/founder-vision.png" 
            alt="Jayathu Sanka - Founder of JZER Salon" 
            className="founder-real-img"
          />
        </div>
        <div className="founder-content">
          <span className="sec-label">The Vision</span>
          <h2 className="sec-title-left">The Story Behind JZER</h2>
          <p className="founder-p">
            "Every great brand has a beginning. JZER was born from a simple idea to create a space where beauty, grooming, and personal care come together in a way that feels distinctly elevated.
          </p>
          <p className="founder-p">
            With a degree in Computer Science from the University of Colombo School of Computing (UCSC), I have always valued precision, creativity, and obsessive attention to detail. Those same qualities shaped my journey and inspired me to craft a salon experience that goes far beyond expectations.
          </p>
          <p className="founder-p">
            More than just a cut or a style, JZER is about how you feel. A place to take a moment for yourself, enjoy genuine care, and leave feeling your absolute best. <strong style={{ color: '#ffffff', fontWeight: 700 }}>Where every detail matters.</strong>"
          </p>
          <div className="signature">
            <div className="sig-line"></div>
            <div>
              <div style={{ fontFamily: "'Cinzel', serif", color: 'var(--butter)', fontSize: '1.05rem', fontWeight: 600, letterSpacing: '0.04em' }}>
                Jayathu Sanka
              </div>
              <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.55)', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '2px' }}>
                Founder, JZER &bull; UCSC Alumnus
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderStory;
