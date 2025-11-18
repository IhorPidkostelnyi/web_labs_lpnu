import React from 'react';
import { Link } from 'react-router-dom'; 
import PrimaryButton from './PrimaryButton';
  
const ProductCard = ({ product, showViewButton = true }) => {
  return (
    <div className="card">
      <img 
        src={product.image}
        alt={product.manufacturer} 
        className="card-image"
      />

      <div className="card-content">
        <h3>{product.manufacturer}</h3>
        <p>{product.description}</p>
        <p className="card-price">Price: <span>${product.price}</span></p>
      </div>

      {showViewButton && (
        <div className="card-actions">
          <Link to={`/catalog/${product.id}`} style={{ textDecoration: 'none' }}>
             <PrimaryButton>View more</PrimaryButton>
          </Link>
        </div>
      )}
    </div>
  );
};

export default ProductCard;