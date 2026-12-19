import React from 'react';
import { seasonalOffers, WHATSAPP_BASE } from '../../data/seasonalOffers';

const Offers = () => {
  return (
    <section id="offers">
      <div className="offers-header">
        <span className="sec-label">Seasonal Privilege</span>
        <h2 className="sec-title offers-main-title">Christmas Specials</h2>
        <div className="editorial-gold-bar offers-gold-bar"></div>
        <p className="offers-tagline">JZER · LIMITED SEASONAL OFFERS</p>
      </div>

      {/* Single Unified Gift Box Tile */}
      <div className="offers-gift-box">
        {/* Settled Frost & Snow Drift along Upper Edges */}
        <img
          src="/snow-cap-wisp.png"
          alt=""
          className="snow-cap snow-cap-offers-wisp"
          aria-hidden="true"
        />
        <img
          src="/snow-cap-right.png"
          alt=""
          className="snow-cap snow-cap-offers"
          aria-hidden="true"
        />

        {/* Seamless Crimson Velvet Ribbon Cross & Tied Bow (clipped cleanly to box border) */}
        <div className="offers-ribbon-layer" aria-hidden="true">
          <div className="offers-ribbon-h"></div>
          <div className="offers-ribbon-v"></div>
          <img
            src="/christmas-bow.png"
            alt=""
            className="offers-gift-bow"
          />
        </div>

        {/* Interior Compartments with Mystery Box Divider Lines */}
        <div className="offers-compartments-wrap">
          <div className="offers-chamber">
            {seasonalOffers.map((offer) => (
              <article
                key={offer.id}
                className={`offer-compartment ${offer.featured ? 'offer-compartment-featured' : ''}`}
              >
                <div className="offer-slot-top">
                  <span className="offer-slot-eyebrow">{offer.badge}</span>
                  <span className="offer-slot-saving">{offer.savings}</span>
                </div>

                <div className="offer-slot-body">
                  <h3 className="offer-slot-title">{offer.title}</h3>
                  {offer.subtitle && (
                    <div className="offer-slot-subtitle">{offer.subtitle}</div>
                  )}
                  <div className="offer-slot-audience">{offer.audience}</div>
                  <p className="offer-slot-includes">{offer.includes}</p>
                </div>

                <div className="offer-slot-footer">
                  <div className="offer-slot-pricing">
                    <span className="offer-old-price">{offer.oldPrice}</span>
                    <div className="offer-new-price-wrap">
                      <span className="offer-new-price">{offer.newPrice}</span>
                      <span className="offer-currency">LKR</span>
                    </div>
                  </div>

                  <a
                    href={`${WHATSAPP_BASE}${encodeURIComponent(offer.whatsappText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={offer.featured ? 'btn-p offer-slot-btn' : 'btn-g offer-slot-btn'}
                  >
                    {offer.ctaLabel}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <p className="offers-footnote">
        Christmas Week: Dec 21 – 27 • All prices in LKR • Appointments &amp; walk-ins welcome
      </p>
    </section>
  );
};

export default Offers;
