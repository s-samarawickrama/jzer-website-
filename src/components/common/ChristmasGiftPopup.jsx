import React, { useState, useEffect, useCallback } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { seasonalOffers, WHATSAPP_BASE } from '../../data/seasonalOffers';

const POPUP_STORAGE_KEY = 'jzer_christmas_popup_seen';

function hasSeenPopup() {
  try {
    return window.sessionStorage.getItem(POPUP_STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function markPopupSeen() {
  try {
    window.sessionStorage.setItem(POPUP_STORAGE_KEY, '1');
  } catch {
    // Ignore storage quota/private browsing restrictions
  }
}

const ChristmasGiftPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLauncher, setShowLauncher] = useState(() =>
    typeof window !== 'undefined' ? hasSeenPopup() : false
  );

  const openPopup = useCallback(() => {
    setIsOpen(true);
    setShowLauncher(false);
    markPopupSeen();
  }, []);

  const closePopup = useCallback(() => {
    setIsOpen(false);
    setShowLauncher(true);
    markPopupSeen();
  }, []);

  const handleViewOffersSection = useCallback(() => {
    setIsOpen(false);
    setShowLauncher(true);
    markPopupSeen();
    const target = document.getElementById('offers');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Open once per session after Hero logo entrance settles
  useEffect(() => {
    if (hasSeenPopup()) {
      setShowLauncher(true);
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
      markPopupSeen();
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  // Keyboard Escape handler while popup is open
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closePopup]);

  return (
    <>
      {isOpen && (
        <div
          className="gift-popup-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gift-popup-title"
          onClick={closePopup}
        >
          <div className="gift-popup-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gift-popup-close"
              onClick={closePopup}
              aria-label="Close Christmas offers popup"
            >
              <X size={18} strokeWidth={2.2} />
            </button>

            <div className="gift-popup-hero-wrap" aria-hidden="true">
              <div className="gift-popup-halo"></div>
              <img
                src="/christmas-gift-box.png"
                alt=""
                className="gift-popup-hero-box"
              />
            </div>

            <div className="gift-popup-header">
              <span className="gift-popup-eyebrow">
                SEASONAL PRIVILEGE &middot; DEC 21 &ndash; 27
              </span>
              <h2 id="gift-popup-title" className="gift-popup-title">
                Christmas Specials
              </h2>
              <div className="editorial-gold-bar gift-popup-gold-bar"></div>
              <p className="gift-popup-sub">
                Unwrap limited-week grooming &amp; pampering offers at JZER Salon.
              </p>
            </div>

            <div className="gift-popup-offers">
              {seasonalOffers.map((offer) => (
                <div
                  key={offer.id}
                  className={`gift-popup-offer ${offer.featured ? 'gift-popup-offer-featured' : ''}`}
                >
                  <div className="gift-popup-offer-info">
                    <div className="gift-popup-offer-tags">
                      <span className="gift-popup-offer-badge">{offer.badge}</span>
                      <span className="gift-popup-offer-saving">{offer.savings}</span>
                    </div>
                    <h3 className="gift-popup-offer-title">{offer.title}</h3>
                    {offer.subtitle && (
                      <div className="gift-popup-offer-subtitle">{offer.subtitle}</div>
                    )}
                    <p className="gift-popup-offer-includes">{offer.includes}</p>
                  </div>

                  <div className="gift-popup-offer-side">
                    <div className="gift-popup-prices">
                      <span className="gift-popup-old">{offer.oldPrice}</span>
                      <span className="gift-popup-new">
                        {offer.newPrice} <small>LKR</small>
                      </span>
                    </div>
                    <a
                      href={`${WHATSAPP_BASE}${encodeURIComponent(offer.whatsappText)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gift-popup-book-link"
                    >
                      Book <ArrowUpRight size={13} strokeWidth={2.2} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="gift-popup-actions">
              <button
                type="button"
                className="btn-p gift-popup-primary-btn"
                onClick={handleViewOffersSection}
              >
                Explore Full Offers
              </button>
              <button
                type="button"
                className="gift-popup-later-btn"
                onClick={closePopup}
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      {showLauncher && !isOpen && (
        <button
          type="button"
          className="gift-launcher-btn"
          onClick={openPopup}
          aria-label="Open Christmas Specials offers popup"
        >
          <span className="gift-launcher-glow" aria-hidden="true"></span>
          <img
            src="/christmas-gift-box.png"
            alt=""
            className="gift-launcher-img"
            aria-hidden="true"
          />
          <span className="gift-launcher-label">Offers</span>
        </button>
      )}
    </>
  );
};

export default ChristmasGiftPopup;
