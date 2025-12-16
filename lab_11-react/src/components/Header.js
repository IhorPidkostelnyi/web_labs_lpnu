import React from 'react';
import { NavLink } from 'react-router-dom';
import logoImage from '../assets/logo.png'; 

const Header = () => {
  return (
    <header>
      <div className="logo-placeholder"> 
        <NavLink to="/">
          <img src={logoImage} alt="Tree Shop Logo" style={{ height: '40px', display: 'block' }} />
        </NavLink>
      </div>
      
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/catalog">Catalog</NavLink>
        <NavLink to="/cart">Cart</NavLink>
      </div>

      <div className="header-spacer"></div> 
    </header>
  );
};

export default Header;