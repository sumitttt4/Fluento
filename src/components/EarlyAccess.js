import React from 'react';
import './EarlyAccess.css';

function EarlyAccess() {
  const scrollToForm = () => {
    const emailInput = document.querySelector('.waitlist-form input[type="email"]');
    if (emailInput) {
      emailInput.focus();
      emailInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section id="about" className="early-access">
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="particle"></div>
      <div className="container">
        <div className="early-access-content">
          <h2>Be the first to learn smarter. Waitlist now open.</h2>
          <button className="cta-button" onClick={scrollToForm}>
            Join the Waitlist
          </button>
        </div>
      </div>
    </section>
  );
}

export default EarlyAccess;
