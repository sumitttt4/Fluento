import React from 'react';
import { FaTwitter, FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa';
import logo from '../assets/images/logo.svg';
import './Footer.css';

function Footer() {
  return (
    <footer id="contact">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <img src={logo} alt="Fluento Logo" />
            <span>Fluento</span>
          </div>
          <div className="social-icons">
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebook /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
          <p className="copyright">© 2025 Fluento. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
