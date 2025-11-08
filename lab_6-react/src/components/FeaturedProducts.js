import React, { useState, useEffect } from 'react';
import { defaultTrees } from '../data';
import ProductCard from './ProductCard';

const FeaturedProducts = () => {
  const featured = defaultTrees.slice(0, 3);

  return (
    <section className="featured-section">
      <div className="card-grid">
        {featured.map(tree => (
          <ProductCard key={tree.id} product={tree} />
        ))}
      </div>
      
      <div className="view-more-container">
        <button className="btn" style={{backgroundColor: '#555', color: 'white'}}>
          View more
        </button>
      </div>
    </section>
  );
};

export default FeaturedProducts;