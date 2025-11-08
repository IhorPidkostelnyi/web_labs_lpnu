import React from 'react';
import '../index.css';
import logo from '../assets/logo.png';
import facebook from '../assets/facebook.svg';
import twitter from '../assets/twitter.svg';
import instagram from '../assets/instagram.svg';

const Footer = () => (
  <footer className="footer-section">
    <div className="footer-content">
      
      <div className="footer-branding">
        <h4>Про нас:</h4>
        <p>
          Ми пропонуємо найкращі новорічні ялинки з доставкою до вашого дому. Створіть свято разом з нами!
        </p>
      </div>

      <div className="footer-logo">
        <img src={logo} alt="Logo" />
      </div>

      <div className="footer-social">
        <a href="#"><img src={facebook} alt="Facebook" /></a>
        <a href="#"><img src={twitter} alt="Twitter" /></a>
        <a href="#"><img src={instagram} alt="Instagram" /></a>
      </div>

    </div>

    <div className="footer-copyright">
      <p>2025 © Всі права захищені. </p>
    </div>
  </footer>
);

export default Footer;