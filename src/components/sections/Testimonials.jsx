import React, { useState } from 'react';
import { useActiveScrollCard } from '../../hooks/useActiveScrollCard';

// Actual verified Google reviews from JZER Salon's 5.0 Google Business profile (ordered latest first)
const actualGoogleReviews = [
  {
    id: 1,
    author_name: "Ravindu Gunarathna",
    initials: "RG",
    profile_photo_url: "/reviews/avatar-ravindu.jpg",
    rating: 5,
    time: "2 days ago",
    isNew: true,
    text: "Really great experience at JZER Salon. Got exactly the haircut I wanted, and the attention to detail was excellent. Professional service, a comfortable atmosphere, and a great result. Highly recommended! Will definitely be coming back.",
    verified: true
  },
  {
    id: 2,
    author_name: "Hamdhi Mohamed",
    initials: "HM",
    profile_photo_url: "/reviews/avatar-hamdhi.jpg",
    rating: 5,
    time: "4 weeks ago",
    text: "I had a great experience at JZER Salon! The service was excellent, and the staff were very friendly and welcoming. A special thanks to Jayathu Sanka, who is an excellent hairstylist. He gave me exactly the haircut I wanted and did a fantastic job. His attention to detail and professionalism really impressed me. Highly recommend JZER Salon to anyone looking for a great haircut and excellent service. Definitely a place worth visiting again!",
    verified: true
  },
  {
    id: 3,
    author_name: "Dasun Sankalpa",
    initials: "DS",
    profile_photo_url: "/reviews/avatar-dasun.jpg",
    rating: 5,
    time: "3 months ago",
    text: "Really happy with my haircut. The staff were professional and did an amazing job.",
    verified: true
  },
  {
    id: 4,
    author_name: "Chamod Dilshan",
    initials: "CD",
    profile_photo_url: "/reviews/avatar-chamod.jpg",
    rating: 5,
    time: "6 months ago",
    text: "I had a really great experience at this salon. The staff were lovely, the service was exactly what I wanted, and everything felt really professional. You can tell they care about doing a good job. Great value for money as well. Highly recommend!",
    verified: true
  }
];

// Official Google "G" Icon
const GoogleGIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" className="google-g-svg">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 10.03 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
    />
  </svg>
);

const Testimonials = () => {
  const reviews = actualGoogleReviews;
  const ratingMetrics = { rating: '5.0', count: '70+' };
  const [activeIndex, containerRef, setActiveIndex] = useActiveScrollCard(reviews.length);
  const [expandedMap, setExpandedMap] = useState({});

  const toggleExpand = (id) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="testi">
      <div className="testi-header">
        <span className="sec-label">What Our Clients Say</span>
        <div className="google-rating-pill">
          <GoogleGIcon />
          <span className="pill-rating">{ratingMetrics.rating}</span>
          <span className="pill-stars">★★★★★</span>
          <span className="pill-divider">&bull;</span>
          <span className="pill-count">{ratingMetrics.count} Google Reviews</span>
        </div>
        <h2 className="sec-title" style={{ marginBottom: '10px' }}>Real Reviews From Real Clients</h2>
        <p className="gallery-sub" style={{ marginBottom: '45px' }}>
          Rated 5.0 stars across 70+ Google reviews for precision haircuts, beard grooming, and bespoke hair care in Pepiliyana.
        </p>
      </div>

      <div className="t-cards" ref={containerRef}>
        {reviews.map((rev, idx) => {
          const isExpanded = !!expandedMap[rev.id];
          const isLong = rev.text.length > 140;

          return (
            <div 
              key={rev.id} 
              className={`t-card ${activeIndex === idx ? 'is-active' : ''} ${isExpanded ? 'is-expanded' : ''}`}
              onClick={() => {
                setActiveIndex(idx);
                if (isLong) toggleExpand(rev.id);
              }}
              style={{ cursor: isLong ? 'pointer' : 'default' }}
            >
              <div className="t-card-top">
                <div className="stars">
                  {'★'.repeat(rev.rating || 5)}
                </div>
                {rev.isNew && (
                  <span className="review-new-badge">NEW</span>
                )}
              </div>

              <div className="quote-wrap">
                <p className={`quote ${!isExpanded && isLong ? 'quote-clamped' : ''}`}>
                  "{rev.text}"
                </p>
                {isLong && (
                  <button 
                    type="button" 
                    className="read-more-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleExpand(rev.id);
                    }}
                  >
                    {isExpanded ? 'Read less ↑' : 'Read more ↓'}
                  </button>
                )}
              </div>

              <div className="auth">
                {rev.profile_photo_url ? (
                  <img src={rev.profile_photo_url} alt={rev.author_name} className="ava-img" />
                ) : (
                  <div className="ava ava-initials">{rev.initials || 'VC'}</div>
                )}
                <div>
                  <div className="auth-name">{rev.author_name}</div>
                  <div className="auth-role">
                    <span>{rev.time}</span> {rev.isNew && <span style={{ color: 'var(--butter)', fontWeight: 600 }}>&bull; New</span>} &bull; <span>Verified</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="cta-row" style={{ marginTop: '45px', opacity: 1, animation: 'none' }}>
        <a
          href="https://www.google.com/maps/search/?api=1&query=JZER+Salon+Pepiliyana"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-p"
        >
          ★ Read All {ratingMetrics.count} Google Reviews & Leave Feedback
        </a>
      </div>
    </section>
  );
};

export default Testimonials;
