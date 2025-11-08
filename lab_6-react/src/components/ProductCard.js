import React from 'react';
import PrimaryButton from './PrimaryButton';

const ProductCard = ({ product }) => {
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

      <div className="card-actions">
        <PrimaryButton>View more</PrimaryButton>
      </div>
    </div>
  );
};

export default ProductCard;