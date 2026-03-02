import React from 'react'
import './Services.css'
import arrow_outward from '../../assets/arrow_outward.png'
import brand from '../../assets/brand.png'
import data from '../../assets/data.png'
import performance from '../../assets/performance.png'
import social from '../../assets/social.png'
import strategic from '../../assets/strategic.png'
import website from '../../assets/website.png'

    // THIS IS THE MISSING FUNCTION
    const handleScrollToContact = () => {
        const contactSection = document.getElementById('contact-us');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
            setMobileMenu(false); // Closes mobile menu after clicking
        }
    };
    
const servicesData = [
  { id: 1, title: "Strategic Digital Planning", icon: brand },
  { id: 2, title: "Performance Advertising", icon: data },
  { id: 3, title: "Brand Identity & Creative Solutions", icon: performance },
  { id: 4, title: "Data-Driven Campaigns", icon: social },
  { id: 5, title: "Social Media Growth & Engagement", icon: strategic},
  { id: 6, title: "Website & App Development", icon: website },
];

const Services = () => {
  return (
    <section id="services" className="services-section">
      <div className="pixel-sidebar">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="pixel-dot" style={{ opacity: Math.random() }}></div>
        ))}
      </div>

      <div className="content-wrapper">
        <h2 className="section-title">Our Services</h2>

        <div className="services-grid">
          {servicesData.map((service) => (
            <div key={service.id} className="service-item">
              <div className="service-row">
                <span className="service-name">{service.title}</span>
                <div className="icon-box">
         <img 
                    src={service.icon} 
                    alt={service.title} 
                    className="service-icon-img" 
                  />
                </div>
              </div>
              <div className="service-divider"></div>
            </div>
          ))}
        </div>

        <div className="cta-wrapper">
          <button className="btn" onClick={handleScrollToContact}>Contact Us<img src={arrow_outward}/></button>
        </div>
      </div>
    </section>
  );
};

export default Services;
