import React from 'react';
import friendlyUiIcon from '../assets/images/friendly-ui-icon.svg';
import freeIcon from '../assets/images/free-icon.svg';
import personalizedIcon from '../assets/images/personalized-icon.svg';
import communityIcon from '../assets/images/community-icon.svg';
import './Features.css';

function Features() {
  const features = [
    {
      icon: friendlyUiIcon,
      title: 'Friendly UI',
      description: 'Simple, intuitive design makes learning a joy, not a chore.'
    },
    {
      icon: freeIcon,
      title: 'Free to Start',
      description: 'Begin your language journey without spending a penny.'
    },
    {
      icon: personalizedIcon,
      title: 'Personalized Learning',
      description: 'Adaptive lessons that match your pace and learning style.'
    },
    {
      icon: communityIcon,
      title: 'Community Focus',
      description: 'Learn together with friends and language enthusiasts worldwide.'
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <h2>Why Choose Fluento?</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                <img src={feature.icon} alt={feature.title} />
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
