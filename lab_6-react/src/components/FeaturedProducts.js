import React, { useState } from 'react';
import ProductCard from './ProductCard';
import { defaultTrees } from '../data/defaultTrees';

const FeaturedProducts = () => {
  const features = defaultTrees.slice(0, 3);
  
  const [showMoreText, setShowMoreText] = useState(false);

  return (
    <section style={{ padding: '40px 20px' }}>
      
      <div className="card-grid">
        {features.map(tree => (
          <ProductCard key={tree.id} product={tree} />
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button 
          onClick={() => setShowMoreText(!showMoreText)}
          style={{ 
            padding: '12px 30px', 
            backgroundColor: '#4a4a4a', 
            color: 'white', 
            border: 'none', 
            borderRadius: '4px', 
            cursor: 'pointer',
            fontSize: '14px',
            textTransform: 'uppercase',
            letterSpacing: '1px'
          }}
        >
          {showMoreText ? 'Hide Info' : 'View More'}
        </button>

        {showMoreText && (
          <div style={{ marginTop: '30px', maxWidth: '800px', margin: '30px auto 0', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px', textAlign: 'center' }}>
            <h3>Чому обирають наші ялинки?</h3>
            <p style={{ lineHeight: '1.6', color: '#555', marginTop: '10px' }}>
              Наші ялинки виготовлені з екологічно чистих матеріалів. Вони виглядають максимально реалістично 
              завдяки технології литих гілок. Ми гарантуємо, що вони стануть окрасою вашого дому на довгі роки!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;