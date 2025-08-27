import React, { useState, useEffect } from 'react';
import logo from '../assets/images/logo.svg';
import './Header.css';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={closeMenu}>
          <img src={logo} alt="Fluento Logo" />
          <span>Fluento</span>
        </a>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li>
            <a href="#features" className="nav-link" onClick={closeMenu}>
              Features
            </a>
          </li>
          <li>
            <a href="#languages" className="nav-link" onClick={closeMenu}>
              Languages
            </a>
          </li>
          <li>
            <a href="#about" className="nav-link" onClick={closeMenu}>
              About
            </a>
          </li>
          <li>
            <a href="#contact" className="nav-link" onClick={closeMenu}>
              Contact
            </a>
          </li>
          <li className="mobile-buttons">
            <a href="#login" className="login-btn" onClick={closeMenu}>
              Login
            </a>
            <a href="#signup" className="signup-btn" onClick={closeMenu}>
              Get Started
            </a>
          </li>
        </ul>

        <div className="nav-buttons">
          <a href="#login" className="login-btn">
            Login
          </a>
          <a href="#signup" className="signup-btn">
            Get Started
          </a>
        </div>

        <button 
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}

export default Header;
