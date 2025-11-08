import React from 'react';
import heroImage from '../assets/hero-tree.jpg'; 

const Hero = () => {
  return (
    <div className="hero-section">
      <div className="hero-text">
        <h1>Найкращі ялинки для вашого свята</h1>
        <p>
          Ласкаво просимо до нашого магазину! У нас ви знайдете широкий
          асортимент штучних ялинок на будь-який смак – від класичних
          зелених до ексклюзивних литих моделей. Гарантуємо якість
          та святковий настрій!
        </p>
      </div>

      <img 
        src={heroImage} 
        alt="Святкова різдвяна ялинка" 
        className="hero-image"
      />
    </div>
  );
};

export default Hero;