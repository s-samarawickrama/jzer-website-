import React from 'react';

const jzerExperience = [
  {
    name: "The Classic",
    includes: "Haircut + Beard",
    price: "900"
  },
  {
    name: "The Refresh",
    includes: "Haircut + Beard + Wash",
    price: "1,200"
  },
  {
    name: "The Signature",
    includes: "Haircut + Beard + Full Massage (20 Minutes)",
    price: "1,800"
  },
  {
    name: "The Ultimate",
    includes: "Haircut + Beard + Full Massage (20 Minutes) + Wash",
    price: "2,000"
  }
];

const gentlemenClub = [
  { name: "Haircut", price: "600" },
  { name: "Fade Cut", price: "800" },
  { name: "Scissor Cut", price: "800" },
  { name: "School Cut", price: "500" },
  { name: "Beard Trim", price: "400" },
  { name: "Beard Outline", price: "400" },
  { name: "Hair Setting + Wash", price: "1,000" }
];

const greyCoverage = [
  { name: "Black Hair Dye", desc: "(Grey Hair Coverage)", price: "600" },
  { name: "Haircut + Black Hair Dye", price: "1,200" },
  { name: "Haircut + Black Hair Dye + Wash", price: "1,500" },
  { name: "Beard Cut + Beard Dye", price: "900" },
  { name: "Beard Cut + Beard Dye + Wash", price: "1,200" }
];

const massageServices = [
  { name: "Head Massage", desc: "(7 Minutes)", price: "500" },
  { name: "Full Massage – Head, Shoulder & Back", desc: "(20 Minutes)", price: "1,200" }
];

const ladiesLounge = [
  { name: "Haircut + Wash + Setting", desc: "(Any Hair Length)", price: "4,500" }
];

const Services = () => {
  return (
    <section id="services">
      <div className="editorial-main-header">
        <span className="editorial-sub-tag">WHAT WE OFFER</span>
        <h2 className="editorial-main-title">CRAFTED SERVICES</h2>
        <div className="editorial-gold-bar"></div>
      </div>

      <div className="services-glass-panel">
        <img
          src="/snow-cap-left.png"
          alt=""
          className="snow-cap snow-cap-services-left"
          aria-hidden="true"
        />
        <img
          src="/snow-cap-slim.png"
          alt=""
          className="snow-cap snow-cap-services-slim"
          aria-hidden="true"
        />
        <img
          src="/snow-cap-services-right.png"
          alt=""
          className="snow-cap snow-cap-services-right"
          aria-hidden="true"
        />
        {/* Top Full-Width Section: Ladies' Lounge */}
        <div className="menu-group-block">
          <div className="group-header">
            <h3 className="group-title">LADIES' LOUNGE</h3>
            <span className="group-sub">Dedicated Women's Styling</span>
          </div>
          <div className="group-items-stack">
            {ladiesLounge.map((item, idx) => (
              <div key={idx} className="service-light-row ladies-light-row">
                <div className="row-left-content">
                  <span className="row-name">{item.name}</span>
                  {item.desc && <span className="row-desc">{item.desc}</span>}
                </div>
                <span className="row-price">{item.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="services-section-divider"></div>

        {/* Section 2: Men's Manor */}
        <div className="menu-group-block mens-manor-header">
          <div className="group-header">
            <h3 className="group-title">MEN'S MANOR</h3>
            <span className="group-sub">Dedicated Men's Grooming</span>
          </div>
        </div>

        {/* Bottom 2-Column Section */}
        <div className="services-magazine-layout">
          {/* Column 1: Experience & Gentlemen */}
          <div className="menu-col col-left">
            {/* 1. THE JZER EXPERIENCE */}
            <div className="menu-group-block">
              <div className="group-header">
                <h3 className="group-title">THE JZER EXPERIENCE</h3>
                <span className="group-sub">Signature Grooming Packages</span>
              </div>
              <div className="group-items-stack">
                {jzerExperience.map((item, idx) => (
                  <div key={idx} className="service-light-row">
                    <div className="row-left-content">
                      <span className="row-name">{item.name}</span>
                      {item.includes && <span className="row-desc">{item.includes}</span>}
                    </div>
                    <span className="row-price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="menu-group-divider"></div>

            {/* 2. THE GENTLEMEN'S CLUB */}
            <div className="menu-group-block">
              <div className="group-header">
                <h3 className="group-title">THE GENTLEMEN'S CLUB</h3>
                <span className="group-sub">Individual Grooming Services</span>
              </div>
              <div className="group-items-stack">
                {gentlemenClub.map((item, idx) => (
                  <div key={idx} className="service-light-row">
                    <div className="row-left-content">
                      <span className="row-name">{item.name}</span>
                    </div>
                    <span className="row-price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Grey Coverage & Massage */}
          <div className="menu-col col-right">
            {/* 3. GREY HAIR COVERAGE */}
            <div className="menu-group-block">
              <div className="group-header">
                <h3 className="group-title">GREY HAIR COVERAGE</h3>
                <span className="group-sub">Black Hair Dye Services</span>
              </div>
              <div className="group-items-stack">
                {greyCoverage.map((item, idx) => (
                  <div key={idx} className="service-light-row">
                    <div className="row-left-content">
                      <span className="row-name">{item.name}</span>
                      {item.desc && <span className="row-desc">{item.desc}</span>}
                    </div>
                    <span className="row-price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="menu-group-divider"></div>

            {/* 4. MASSAGE & RELAXATION */}
            <div className="menu-group-block">
              <div className="group-header">
                <h3 className="group-title">MASSAGE & RELAXATION</h3>
                <span className="group-sub">Therapeutic Tension Relief</span>
              </div>
              <div className="group-items-stack">
                {massageServices.map((item, idx) => (
                  <div key={idx} className="service-light-row">
                    <div className="row-left-content">
                      <span className="row-name">{item.name}</span>
                      {item.desc && <span className="row-desc">{item.desc}</span>}
                    </div>
                    <span className="row-price">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="services-panel-footer">
          <span className="services-currency-note">ALL PRICES IN LKR</span>
        </div>
      </div>
    </section>
  );
};

export default Services;
