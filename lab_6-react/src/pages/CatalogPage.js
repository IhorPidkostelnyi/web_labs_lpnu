import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { defaultTrees } from '../data/defaultTrees';

const CatalogPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const filteredTrees = useMemo(() => {
    return defaultTrees.filter(tree => {
      const matchesSearch = tree.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
      
      let matchesFilter = true;
      if (filterType === 'cheap') {
        matchesFilter = tree.price < 2500;
      } else if (filterType === 'expensive') {
        matchesFilter = tree.price >= 2500;
      }

      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, filterType]);

  return (
    <div className="catalog-page">
      
      <div className="filters" style={{ padding: '20px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Search trees..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <select 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        >
          <option value="all">All Prices</option>
          <option value="cheap">Budget (Below $2500)</option>
          <option value="expensive">Premium (Above $2500)</option>
        </select>
      </div>
      
      <main className="catalog-grid-container">
        <div className="card-grid">
          {filteredTrees.length > 0 ? (
            filteredTrees.map(tree => (
              <ProductCard key={tree.id} product={tree} />
            ))
          ) : (
            <p style={{ textAlign: 'center', width: '100%' }}>No items found matching your search.</p>
          )}
        </div>
      </main>
    </div>
  );
};

export default CatalogPage;