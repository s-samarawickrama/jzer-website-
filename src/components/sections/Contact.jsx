import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Security Sanitizer: Strips out HTML/script tags and control characters
  const sanitize = (str) => {
    return str
      .replace(/[<>]/g, '')
      .replace(/[\x00-\x1F\x7F]/g, '');
  };

  const validate = () => {
    const errs = {};
    const trimmedName = formData.name.trim();
    const trimmedContact = formData.contact.trim();
    const trimmedMessage = formData.message.trim();

    // 1. Name validation (2 - 60 chars)
    if (!trimmedName || trimmedName.length < 2) {
      errs.name = 'Please enter your full name (at least 2 characters).';
    } else if (trimmedName.length > 60) {
      errs.name = 'Name must be 60 characters or less.';
    }

    // 2. Contact validation (Phone or Email)
    if (!trimmedContact) {
      errs.contact = 'Please provide a valid phone number or email.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneDigits = trimmedContact.replace(/[\s\-\(\)\+]/g, '');
      const isPhone = /^\d{7,15}$/.test(phoneDigits);
      const isEmail = emailRegex.test(trimmedContact);

      if (!isPhone && !isEmail) {
        errs.contact = 'Please enter a valid phone number (e.g. 078 146 8851) or email.';
      }
    }

    // 3. Message validation (5 - 500 chars)
    if (!trimmedMessage || trimmedMessage.length < 5) {
      errs.message = 'Please enter your message or booking inquiry (at least 5 characters).';
    } else if (trimmedMessage.length > 500) {
      errs.message = 'Message must be 500 characters or less.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    if (!validate()) return;

    setIsSubmitting(true);

    const safeName = sanitize(formData.name.trim());
    const safeContact = sanitize(formData.contact.trim());
    const safeMessage = sanitize(formData.message.trim());

    const text = `Hello JZER Salon! My name is ${safeName}.${safeContact ? ` (Contact: ${safeContact})` : ''} \n\nInquiry: ${safeMessage}`;
    window.open(`https://wa.me/94781468851?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');

    // Anti-spam debounce cooldown (3 seconds)
    setTimeout(() => {
      setIsSubmitting(false);
    }, 3000);
  };

  return (
    <section id="contact">
      <span className="sec-label">Contact Us</span>
      <h2 className="sec-title" style={{ marginBottom: '10px' }}>Get In Touch</h2>
      <p className="gallery-sub" style={{ marginBottom: '50px' }}>Questions, bookings, or feedback &mdash; we're one message away.</p>
      
      <div className="contact-g">
        <div className="contact-info">
          <div className="c-row">
            <div className="c-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <div className="c-text">
              <a href="https://www.google.com/maps/search/?api=1&query=JZER+Salon+Pepiliyana" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                No. 17, Dehiwala Rd, Pepiliyana, Colombo
              </a>
            </div>
          </div>
          <div className="c-row">
            <div className="c-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
            </div>
            <div className="c-text">
              <a href="tel:0781468851" style={{ color: 'inherit', textDecoration: 'none' }}>078 146 8851</a> &bull; <a href="tel:0762003457" style={{ color: 'inherit', textDecoration: 'none' }}>076 200 3457</a>
            </div>
          </div>
          <div className="c-row">
            <div className="c-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </div>
            <div className="c-text">
              <a href="https://wa.me/94781468851?text=Hello%20JZER%20Salon,%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                078 146 8851 &bull; WhatsApp Business
              </a>
            </div>
          </div>
          <div className="c-row">
            <div className="c-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
            </div>
            <div className="c-text">
              <a href="mailto:info@jzersalon.com" style={{ color: 'inherit', textDecoration: 'none' }}>info@jzersalon.com</a>
            </div>
          </div>
          
          <div className="c-socials">
            <span className="c-socials-label">Follow us</span>
            <a href="https://wa.me/94781468851?text=Hello%20JZER%20Salon,%20I%20would%20like%20to%20book%20an%20appointment." target="_blank" rel="noopener noreferrer" title="WhatsApp Business (+94 78 146 8851)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
              </svg>
            </a>
            <a href="https://www.instagram.com/jzer_salon/" target="_blank" rel="noopener noreferrer" title="Instagram (@jzer_salon)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="https://www.facebook.com/p/JZER-Salon-61583281833254/" target="_blank" rel="noopener noreferrer" title="Facebook (JZER Salon)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="https://www.tiktok.com/@jzersalon" target="_blank" rel="noopener noreferrer" className="tiktok-icon-svg" title="TikTok (@jzersalon)">
              <svg viewBox="0 0 24 24" fill="currentColor" height="20" width="20">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
              </svg>
            </a>
            <a href="https://www.google.com/maps/search/?api=1&query=JZER+Salon+Pepiliyana" target="_blank" rel="noopener noreferrer" title="Google Reviews (5.0 ★)">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" height="20" width="20">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleWhatsAppSubmit} noValidate>
            <div className="form-group">
              <input 
                type="text" 
                placeholder="Full Name" 
                className={`form-input ${errors.name ? 'input-error' : ''}`} 
                value={formData.name}
                maxLength={60}
                onChange={(e) => {
                  setFormData({ ...formData, name: sanitize(e.target.value) });
                  if (errors.name) setErrors({ ...errors, name: null });
                }}
                required 
              />
              {errors.name && <span className="form-error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <input 
                type="text" 
                placeholder="Email or Phone Number (e.g. 078 146 8851)" 
                className={`form-input ${errors.contact ? 'input-error' : ''}`} 
                value={formData.contact}
                maxLength={80}
                onChange={(e) => {
                  setFormData({ ...formData, contact: sanitize(e.target.value) });
                  if (errors.contact) setErrors({ ...errors, contact: null });
                }}
                required 
              />
              {errors.contact && <span className="form-error-text">{errors.contact}</span>}
            </div>

            <div className="form-group">
              <textarea 
                placeholder="Tell us what you need &mdash; a booking, a question, anything." 
                className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`} 
                value={formData.message}
                maxLength={500}
                onChange={(e) => {
                  setFormData({ ...formData, message: sanitize(e.target.value) });
                  if (errors.message) setErrors({ ...errors, message: null });
                }}
                required
              ></textarea>
              <div className="form-counter-row">
                {errors.message ? (
                  <span className="form-error-text">{errors.message}</span>
                ) : <span />}
                <span className="form-counter-text">{formData.message.length}/500</span>
              </div>
            </div>

            <button 
              type="submit" 
              className="btn-p form-submit"
              disabled={isSubmitting}
              style={{ opacity: isSubmitting ? 0.7 : 1, cursor: isSubmitting ? 'wait' : 'pointer' }}
            >
              {isSubmitting ? 'Connecting to WhatsApp...' : 'Send via WhatsApp'}
            </button>
            <p className="form-note">Instantly connects you with JZER Salon WhatsApp Business.</p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
