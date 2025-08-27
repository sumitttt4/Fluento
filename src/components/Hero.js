import React, { useState } from 'react';
import heroIllustration from '../assets/images/hero-illustration.svg';
import './Hero.css';

function Hero() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isValidEmail(email)) {
      alert('Thank you! You have been added to our waitlist.');
      setEmail('');
    } else {
      alert('Please enter a valid email address');
    }
  };

  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1>Learn Languages the <span className="highlight">Simple</span> Way</h1>
          <p className="subheadline">Spanish, French, Italian, English & more — coming soon for <span className="highlight">free</span>.</p>
          
          <form className="waitlist-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="cta-button">Join the Waitlist</button>
          </form>
        </div>
        <div className="hero-image">
          <img src={heroIllustration} alt="Language Learning Illustration" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
