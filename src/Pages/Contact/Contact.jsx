import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import '../FormPage.css';
import contactImg from '../../assets/contact-page-illustration.png';
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaBehance, FaDownload } from 'react-icons/fa';

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState("");

  // Function to handle the download
  const handleDownload = () => {
    // This looks for company-profile.pdf inside your 'public' folder
    const fileUrl = '/Company Profile.pdf'; 
    const link = document.createElement('a');
    link.href = fileUrl;
    link.setAttribute('download', 'Company_Profile.pdf'); // The name the user will see
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    emailjs.sendForm('service_p3r2bva', 'template_6ke11vl', form.current, 'HfVA_N1abps96OtQN')
      .then(() => {
        setStatus("Message sent successfully!");
        form.current.reset();
      }, (error) => {
        setStatus("Failed to send. Please try again.");
        console.log(error.text);
      });
  };

  return (
    <div className="form-page-container">
      <div className="left-neon-side">
        <div className="side-content">
          <h1>CONTACT US</h1>
          <p>Fill Up The Form And Our Team Will Get Back To You Soon.</p>
          <img src={contactImg} alt="Contact Illustration" className="side-illustration" />
          <div className="social-find-us">
            <span>FIND US ON</span>
            <div className="social-icons">
              <a href="https://www.facebook.com/profile.php?id=61573443027970" target="_blank" rel="noreferrer"><FaFacebookF /></a>
              <a href="https://github.com/Projec-t01" target="_blank" rel="noreferrer"><FaGithub /></a>
              <a href="https://www.instagram.com/projec.t01..." target="_blank" rel="noreferrer"><FaInstagram /></a>
              <a href="https://www.linkedin.com/company/project-o1/" target="_blank" rel="noreferrer"><FaLinkedinIn /></a>
              <a href="https://www.behance.net/projec-t01" target="_blank" rel="noreferrer"><FaBehance /></a>
            </div>
          </div>
        </div>
      </div>

      <div className="right-black-side">
        <form ref={form} onSubmit={sendEmail} className="main-form">
          <h2>Drop Us A Message</h2>
          <div className="form-grid">
            <div className="input-box">
              <label>Full Name</label>
              <input type="text" name="from_name" placeholder="Type your name..." required />
            </div>
            <div className="input-box">
              <label>Email:</label>
              <input type="email" name="user_email" placeholder="Type your email..." required />
            </div>
            <div className="input-box">
              <label>Phone No.</label>
              <div className="phone-input">
                <input type="text" name="user_phone" placeholder="+20 1222222222" />
              </div>
            </div>
            <div className="input-box">
              <label>How did you hear about us?*</label>
              <select name="source">
                <option value="">Choose Platform</option>
                <option value="Facebook">Facebook</option>
                <option value="Instagram">Instagram</option>
                <option value="LinkedIn">LinkedIn</option>
              </select>
            </div>
            <div className="input-box">
              <label>What can we help you with?*</label>
              <select name="concern" required>
                <option value="">Choose Your Concern</option>
                <option value="Social Media Management">Social Media Management</option>
                <option value="Media Buying">Media Buying</option>
                <option value="Website & App Devolpment">Website & App Devolpment</option>
                <option value="Branding">Branding</option>
                <option value="Campaign">Campaign</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div className="input-box">
              <label>Download Our Company Profile</label>
              {/* Added onClick and updated icon */}
              <button type="button" className="download-btn" onClick={handleDownload}>
                Download <FaDownload style={{marginLeft: '8px'}} />
              </button>
            </div>
            <div className="input-box full-width">
              <label>Leave us a message:</label>
              <textarea name="message" placeholder="Add your text here..." required></textarea>
            </div>
          </div>
          <button type="submit" className="submit-neon-btn">Submit</button>
          {status && <p className="status-text">{status}</p>}
        </form>
      </div>
    </div>
  );
};

export default Contact;