import React from 'react';
import logoImage from '../assets/logo.png'; 

const Header = () => {
  return (
    <header>
      <div className="logo-placeholder"> 
        <a href="/">
          <img src={logoImage} alt="Tree Shop Logo" style={{ height: '40px', display: 'block' }} />
        </a>
      </div>
      
      <div className="nav-links">
        <a href="/" className="active">Home</a>
        <a href="/">Catalog</a>
        <a href="/">Cart</a>
      </div>

      <div className="header-spacer"></div> 
    </header>
  );
};

export default Header;