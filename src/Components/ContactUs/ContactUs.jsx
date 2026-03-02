import React, { useState, useRef } from 'react'; // Added useRef
import emailjs from '@emailjs/browser'; // Import EmailJS
import './ContactUs.css';
import ContactIllustration from '../../assets/contact-illustration.png'; 

const ContactUs = () => {
  const form = useRef(); // Create a reference to the form
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    service: ''
  });

  const [errors, setErrors] = useState({});
  const [isSending, setIsSending] = useState(false); // Loading state

  const validate = () => {
    let tempErrors = {};
    if (!formData.fullName) tempErrors.fullName = "Full Name is required";
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      tempErrors.email = "Email is not valid";
    }

    if (formData.phone && formData.phone.length < 11) {
      tempErrors.phone = "Phone number is too short";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validate()) {
      setIsSending(true);

      // Replace these with your actual EmailJS credentials
      emailjs.sendForm(
        'service_p3r2bva', 
        'template_6ke11vl', 
        form.current, 
        'HfVA_N1abps96OtQN'
      )
      .then((result) => {
          console.log(result.text);
          alert("Message sent successfully!");
          setIsSending(false);
          // Optional: Clear form
          setFormData({ fullName: '', email: '', phone: '', company: '', service: '' });
          e.target.reset();
      }, (error) => {
          console.log(error.text);
          alert("Failed to send message. Please try again.");
          setIsSending(false);
      });
    }
  };

  return (
    <section id="contact-us" className="contact-section">
      <div className="contact-wrapper">
<div className="contact-form-container">
  <h2 className="contact-heading">Contact Us</h2>
  
  <form ref={form} onSubmit={handleSubmit} noValidate>
    <div className="input-group">
      <label>Full Name</label>  
      <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />
    </div>

    <div className="input-group">
      <label>Email:</label>
      <input type="email" name="email" value={formData.email} onChange={handleChange} />
    </div>

    <div className="input-group">
      <label>Phone No.</label>
      <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
    </div>

    {/* This is the section causing the issue on mobile */}
    <div className="form-row">
      <div className="input-group flex-1">
        <label>Company Name</label>
        <input type="text" name="company" value={formData.company} onChange={handleChange} />
      </div>
      <div className="input-group flex-1">
        <label>Service</label>
        <select name="service" value={formData.service} onChange={handleChange}>
          <option value="">Select</option>
          <option value="Social Media Management">Social Media Management</option>
          <option value="Media Buying">Media Buying</option>
          <option value="Website & App Devolpment">Website & App Devolpment</option>
          <option value="Branding">Branding</option>
          <option value="Campaign">Campaign</option>
          <option value="Other">Other</option>
        </select>
      </div>
    </div>

    <button type="submit" className="submit-btn" disabled={isSending}>
      {isSending ? "Processing..." : "Submit"}
    </button>
  </form>
</div>

        <div className="contact-visual">
          <div className="visual-background"></div>
          <div className="illustration-holder">
            <div className="status-bubble"></div>
            <img src={ContactIllustration} alt="Support" className="support-img" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;