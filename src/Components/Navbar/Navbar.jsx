import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Navbar.css'
import logo from '../../assets/logo.png'
import arrow_outward from '../../assets/arrow_outward.png'

const Navbar = () => {
    const [mobileMenu, setMobileMenu] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const toggleMenu = () => {
        setMobileMenu(!mobileMenu);
    };

    // Helper to handle smooth scrolling to sections on the Home page
    const scrollToSection = (sectionId) => {
        setMobileMenu(false);
        
        // If we are navigating to the top of the Home page
        if (sectionId === 'home-top') {
            if (location.pathname !== '/') {
                navigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
            return;
        }

        const element = document.getElementById(sectionId);

        if (location.pathname !== '/') {
            // If not on home, go home first
            navigate('/');
            // Wait for the Home page to render, then scroll
            setTimeout(() => {
                const homeElement = document.getElementById(sectionId);
                if (homeElement) {
                    homeElement.scrollIntoView({ behavior: 'smooth' });
                }
            }, 300); 
        } else {
            // If already on home, scroll immediately
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <nav className='container'>
            {/* Logo links to the very top of Home */}
            <div className="logo-container" onClick={() => scrollToSection('home-top')} style={{cursor: 'pointer'}}>
                <img src={logo} alt='Logo' className='logo'/>
            </div>
            
            <div className="menu-icon" onClick={toggleMenu}>
                <div className={mobileMenu ? "line1 active" : "line1"}></div>
                <div className={mobileMenu ? "line2 active" : "line2"}></div>
                <div className={mobileMenu ? "line3 active" : "line3"}></div>
            </div>

            <ul className={mobileMenu ? "" : "hide-mobile-menu"}>
                {/* Scroll to Top of Home */}
                <li onClick={() => scrollToSection('home-top')}>Home</li>
                
                {/* Internal Section Links */}
                <li onClick={() => scrollToSection('services')}>Services</li>
                <li onClick={() => scrollToSection('about-us')}>About Us</li>
                
                {/* External Page Links */}
                <li>
                    <Link to="/careers" onClick={() => setMobileMenu(false)}>Careers</Link>
                </li>
                
                <li>
                    <Link to="/contact" onClick={() => setMobileMenu(false)}>
                        <button className='btn'>
                            Get Quotation <img src={arrow_outward} alt=''/>
                        </button>
                    </Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar