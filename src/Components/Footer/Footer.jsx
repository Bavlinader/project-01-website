import React, { useState } from 'react'; // Added useState
import emailjs from '@emailjs/browser';
import './Footer.css';
import Phone from '../../assets/phone.png'
import Email from '../../assets/email.png'
import Location from '../../assets/location.png'
import Logo from '../../assets/footer-logo.png'; 
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaBehance } from 'react-icons/fa';

const Footer = () => {
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!subscriberEmail) {
      alert("Please enter an email address.");
      return;
    }

    setIsSubscribing(true);

    // Using the same credentials from your Contact Us section
    // I suggest creating a new Template ID in EmailJS for Newsletters
    const templateParams = {
      subscriber_email: subscriberEmail,
    };

    emailjs.send(
      'service_p3r2bva',   // Your Service ID
      'template_gcmi2au', // Create a new Template ID for this
      templateParams,
      'HfVA_N1abps96OtQN'      // Your Public Key
    )
    .then(() => {
      alert("Thank you for subscribing!");
      setSubscriberEmail(''); // Clear the input
      setIsSubscribing(false);
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      alert("Something went wrong. Please try again.");
      setIsSubscribing(false);
    });
  };

  return (
    <footer className="main-footer">
      <div className="footer-container">
        
        {/* Left: Newsletter */}
        <div className="footer-section subscribe-area">
          <h3>Ready to Dominate the Digital Space?</h3>
          <div className="subscribe-box">
            <input 
              type="email" 
              placeholder="Enter Your Email" 
              value={subscriberEmail}
              onChange={(e) => setSubscriberEmail(e.target.value)}
              required
            />
            <button 
              className="subscribe-btn" 
              onClick={handleSubscribe}
              disabled={isSubscribing}
            >
              {isSubscribing ? "..." : "Subscribe Free"}
            </button>
          </div>
          <p className="footer-tagline">
            Let's take your brand to new heights with <span className="neon-text">PROJECT 01.</span>
          </p>
        </div>

        {/* Center: Brand & Socials */}
        <div className="footer-section brand-area">
          <img src={Logo} alt="Project 01 Logo" className="footer-logo" />
          <div className="social-icons">
            <a href="https://www.facebook.com/profile.php?id=61573443027970"><FaFacebookF /></a>
            <a href="https://github.com/Projec-t01"><FaGithub /></a>
            <a href="https://www.instagram.com/projec.t01..."><FaInstagram /></a>
            <a href="https://www.linkedin.com/company/project-o1/"><FaLinkedinIn /></a>
            <a href="https://www.behance.net/projec-t01"><FaBehance /></a>
          </div>
        </div>

        {/* Right: Contact Info */}
        <div className="footer-section contact-info">
          <h3>Contact Info</h3>
          <div className="info-item">
            <img src={Phone} alt='' />
            <a href="tel:+201222877483">+201222877483</a>
          </div>
          <div className="info-item">
            <img src={Email} alt=''/>
            <a href="mailto:Info@project-o1.com">Info@project-o1.com</a>
          </div>
          <div className="info-item">
            <img src={Location} alt=''/>
            <p>Alexandria, Egypt</p>
          </div>
        </div>

      </div>

      <div className="copyright-bar">
        <p>© Copyright 2025 project-01.com - All rights reserved.</p>
        <div className="footer-links">
          <a href="#">Terms & Conditions</a>
          <span className="separator">|</span>
          <a href="#">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;