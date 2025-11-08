import React from 'react';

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
      </div>
    </div>
  );
};

export default ProductCard;