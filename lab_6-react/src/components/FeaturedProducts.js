import React from 'react';
import { Link } from 'react-router-dom';
import { defaultTrees } from '../data/defaultTrees';
import ProductCard from './ProductCard';
import PrimaryButton from './PrimaryButton';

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
        <Link to="/catalog">
          <PrimaryButton>View more</PrimaryButton>
        </Link>
      </div>
    </section>
  );
};

export default FeaturedProducts;