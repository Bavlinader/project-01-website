  import React, { useRef, useState } from 'react';
  import emailjs from '@emailjs/browser';
  import '../FormPage.css';
  import careersImg from '../../assets/careers-illustration.png';
  import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaBehance, FaUpload } from 'react-icons/fa';

  const Careers = () => {
    const form = useRef();
    const fileInput = useRef();
    const [status, setStatus] = useState("");
    const [fileName, setFileName] = useState("No file selected");

    const handleUploadClick = () => {
      fileInput.current.click(); // Triggers the hidden file input
    };

    const handleFileChange = (e) => {
      if (e.target.files.length > 0) {
        setFileName(e.target.files[0].name);
      }
    };

    const sendEmail = (e) => {
      e.preventDefault();
      setStatus("Submitting...");

      emailjs.sendForm('service_p3r2bva', 'template_6ke11vl', form.current, 'HfVA_N1abps96OtQN')
        .then(() => {
          setStatus("Application sent successfully!");
          form.current.reset();
          setFileName("No file selected");
        }, (error) => {
          setStatus("Submission failed.");
          console.log(error.text);
        });
    };

    return (
      <div className="form-page-container">
        <div className="left-neon-side">
          <div className="side-content">
            <h1>SEARCHING FOR A JOB?</h1>
            <p>Fill Up The Form And Our Team Will Get Back To You Soon.</p>
            <img src={careersImg} alt="Careers Illustration" className="side-illustration" />
            <div className="social-find-us">
              <span>FIND US ON</span>
              <div className="social-icons">
                <a href="https://www.facebook.com/profile.php?id=61573443027970"><FaFacebookF /></a>
                <a href="https://github.com/Projec-t01"><FaGithub /></a>
                <a href="https://www.instagram.com/projec.t01..."><FaInstagram /></a>
                <a href="https://www.linkedin.com/company/project-o1/"><FaLinkedinIn /></a>
                <a href="https://www.behance.net/projec-t01"><FaBehance /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="right-black-side">
          <form ref={form} onSubmit={sendEmail} className="main-form">
            <h2>Apply Now</h2>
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
                <input type="text" name="user_phone" placeholder="+20 1222222222" />
              </div>
              <div className="input-box">
                <label>What role are you applying for?*</label>
                <select name="role" required>
                  <option value="">Choose Your Vacancy</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Social Media Manager">Social Media Manager</option>
                  <option value="Web Developer">Web Developer</option>
                </select>
              </div>
              <div className="input-box">
                <label>How many years of experience?*</label>
                <input type="text" name="experience" placeholder="Type your experience..." />
              </div>
              <div className="input-box">
                <label>Attach Your CV/Portfolio*</label>
                <div className="upload-container">
                  {/* Hidden File Input */}
                  <input 
                    type="file" 
                    name="resume" 
                    ref={fileInput} 
                    onChange={handleFileChange} 
                    style={{ display: 'none' }} 
                  />
                  <div className="upload-area" onClick={handleUploadClick}>
                    <span>{fileName}</span>
                    <button type="button" className="upload-btn">
                      Upload <FaUpload />
                    </button>
                  </div>
                </div>
              </div>
              <div className="input-box full-width">
                <label>Do you want to add something?</label>
                <textarea name="message" placeholder="Add your text here..."></textarea>
              </div>
            </div>
            <button type="submit" className="submit-neon-btn">Submit</button>
            {status && <p className="status-text">{status}</p>}
          </form>
        </div>
      </div>
    );
  };

  export default Careers;