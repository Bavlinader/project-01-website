import React from 'react'
import './Hero.css'
import arrow_outward from '../../assets/arrow_outward.png'

const Hero = () => {

    const handleScrollToContact = () => {
        const contactSection = document.getElementById('contact-us');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div id="Home" className='hero container'>
            <div className="hero-text">
                <div className='round'>From Vision to Viral</div>
                <h1>Elevate Your Brand with Cutting-Edge Digital Solutions</h1>
                <p>At Project 01, we empower brands to excel in the digital landscape. Our sophisticated advertising strategies, underpinned by data-driven insights and a commitment to creative excellence, ensure your business reaches the right audience at the right time.</p>
                <button className='btn' onClick={handleScrollToContact}>
                    Get Started <img src={arrow_outward} alt="arrow"/>
                </button>
            </div>
        </div>
    )
}

export default Hero