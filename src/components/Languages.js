import React, { useRef, useEffect } from 'react';
import './Languages.css';

function Languages() {
  const carouselRef = useRef(null);
  
  const languages = [
    { flag: '🇪🇸', name: 'Spanish' },
    { flag: '🇫🇷', name: 'French' },
    { flag: '🇮🇹', name: 'Italian' },
    { flag: '🇬🇧', name: 'English' },
    { flag: '🇩🇪', name: 'German' },
    { flag: '🇯🇵', name: 'Japanese' },
    { flag: '🇰🇷', name: 'Korean' },
    { flag: '🇨🇳', name: 'Chinese' }
  ];

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || window.innerWidth <= 768) return;

    let scrollAmount = 0;
    let isHovered = false;
    const scrollSpeed = 1;
    const maxScroll = carousel.scrollWidth - carousel.clientWidth;

    const autoScroll = () => {
      if (!isHovered) {
        if (scrollAmount >= maxScroll) {
          scrollAmount = 0;
          carousel.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          scrollAmount += scrollSpeed;
          carousel.scrollLeft = scrollAmount;
        }
        requestAnimationFrame(autoScroll);
      }
    };

    carousel.addEventListener('mouseenter', () => { isHovered = true; });
    carousel.addEventListener('mouseleave', () => {
      isHovered = false;
      requestAnimationFrame(autoScroll);
    });

    requestAnimationFrame(autoScroll);

    return () => {
      carousel.removeEventListener('mouseenter', () => { isHovered = true; });
      carousel.removeEventListener('mouseleave', () => { isHovered = false; });
    };
  }, []);

  return (
    <section id="languages" className="languages">
      <div className="container">
        <h2>Languages Coming Soon</h2>
        <div className="language-carousel" ref={carouselRef}>
          {languages.map((language, index) => (
            <div className="language-card" key={index}>
              <div className="flag">{language.flag}</div>
              <h3>{language.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Languages;
