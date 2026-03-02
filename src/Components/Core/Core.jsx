import React, { useState } from 'react';
import './Core.css';
import ValueImage1 from '../../assets/Core-1.png';
import ValueImage2 from '../../assets/Core-2.png';
import ValueImage3 from '../../assets/Core-3.png';
import ValueImage4 from '../../assets/Core-4.png';
import ValueImage5 from '../../assets/Core-5.png';
import arrow_left from '../../assets/Arrow left-circle.png';
import arrow_right from '../../assets/Arrow right-circle.png';

const valuesData = [
  { id: 1, title: "Customer-Centric", description: "Our approach is always tailored to the unique needs and goals of each business.", image: ValueImage1  },
  { id: 2, title: "Collaboration", description: "We work closely with our clients to create strategies that align with their vision.", image: ValueImage2 },
  { id: 3, title: "Results-Driven", description: "Every strategy we implement is focused on delivering measurable success.", image: ValueImage3 },
  { id: 4, title: "Transparency", description: "We believe in open and honest communication with our clients.", image: ValueImage4 },
  { id: 5, title: "Innovation", description: "We embrace creativity and new technologies to stay ahead in the digital space.", image: ValueImage5 }
];

const CoreValues = () => {
  const [index, setIndex] = useState(0);

  const nextSlide = () => setIndex((prev) => (prev + 1) % valuesData.length);
  const prevSlide = () => setIndex((prev) => (prev === 0 ? valuesData.length - 1 : prev - 1));

  return (
    <section id='about-us' className="core-values-section">
      <h2 className="core-values-heading">Make Your Brand Unforgettable</h2>

      <div className="core-values-container">
        
        {/* Navigation Arrows positioned on the center seam */}
        <div className="navigation-controls">
            <button className="slider-arrow left" onClick={prevSlide}>
              <img src={arrow_left} alt="Prev" />
            </button>
            <button className="slider-arrow right" onClick={nextSlide}>
              <img src={arrow_right} alt="Next" />
            </button>
        </div>

        <div className="dual-box-wrapper" key={index}>
          {/* Neon Box: 901px */}
          <div className="neon-box">
            <div className="value-content">
              <strong className="value-title">{valuesData[index].title}</strong>
              <p className="value-description">{valuesData[index].description}</p>
            </div>
          </div>

          {/* Black Box: 451px */}
          <div className="black-box">
            <div className="illustration-wrapper">
                <img src={valuesData[index].image} alt={valuesData[index].title} className="hand-image" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;