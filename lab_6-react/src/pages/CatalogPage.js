import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import { fetchTrees } from '../api'; 

const CatalogPage = () => {
  const [trees, setTrees] = useState([]);      
  const [loading, setLoading] = useState(true); 
  
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const loadData = async () => {
    setLoading(true);
    try {

      
      const data = await fetchTrees(searchTerm, filterType);
      setTrees(data);
    } catch (error) {
      alert("Не вдалося завантажити дані");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
        loadData();
    }, 500); 

    return () => clearTimeout(timeoutId);
  }, [searchTerm, filterType]);

  return (
    <div className="catalog-page">
      
      <div className="filters" style={{ padding: '20px', display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <input 
          type="text" 
          placeholder="Пошук ялинок..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
        />

        <select 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid #ccc' }}
        >
          <option value="all">Всі ціни</option>
          <option value="cheap">Бюджетні (до 2500)</option>
          <option value="expensive">Преміум (від 2500)</option>
        </select>
      </div>
      
      <main className="catalog-grid-container">
        {loading ? (
          <Loader /> 
        ) : (
          <div className="card-grid">
            {trees.length > 0 ? (
              trees.map(tree => (
                <ProductCard key={tree.id} product={tree} />
              ))
            ) : (
              <p style={{ textAlign: 'center', width: '100%' }}>Товарів не знайдено.</p>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default CatalogPage;