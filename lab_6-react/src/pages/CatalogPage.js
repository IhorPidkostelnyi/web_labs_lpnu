import React from 'react';
import FilterBar from '../components/FilterBar';
import ProductCard from '../components/ProductCard';
import { defaultTrees } from '../data/defaultTrees';

const CatalogPage = () => {
  return (
    <div className="catalog-page">
      <FilterBar />
      
      <main className="catalog-grid-container">
        <div className="card-grid">
          {defaultTrees.map(tree => (
            <ProductCard key={tree.id} product={tree} />
          ))}
        </div>
      </main>
    </div>
  );
};

export default CatalogPage;