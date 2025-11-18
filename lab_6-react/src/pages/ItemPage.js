import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { defaultTrees } from '../data/defaultTrees';
import PrimaryButton from '../components/PrimaryButton';

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const item = defaultTrees.find(tree => tree.id === parseInt(id));

  const [count, setCount] = useState(1);
  const [selectedOption, setSelectedOption] = useState('standard');

  if (!item) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Item not found</div>;
  }

  return (
    <div className="item-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: '1 1 400px', backgroundColor: '#e0e0e0', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px', borderRadius: '8px' }}>
          <img 
            src={item.image} 
            alt={item.manufacturer} 
            style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'cover', borderRadius: '8px' }} 
          />
        </div>

        <div style={{ flex: '1 1 400px' }}>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
            <span style={{ background: '#333', color: '#fff', padding: '5px 10px', borderRadius: '20px', fontSize: '0.8rem' }}>Top seller</span>
            <span style={{ background: '#008080', color: '#fff', padding: '5px 10px', borderRadius: '20px', fontSize: '0.8rem' }}>New arrival</span>
          </div>

          <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{item.manufacturer}</h1>
          
          <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '30px' }}>
            {item.description} Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
            Nunc maximus, nulla ut commodo sagittis, sapien dui mattis dui.
          </p>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Countable field</label>
              <input 
                type="number" 
                value={count} 
                onChange={(e) => setCount(e.target.value)}
                style={{ padding: '10px', border: '1px solid #000', borderRadius: '4px', width: '100px' }} 
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Selectable Field</label>
              <select 
                value={selectedOption} 
                onChange={(e) => setSelectedOption(e.target.value)}
                style={{ padding: '10px', border: '1px solid #000', borderRadius: '4px', width: '150px' }}
              >
                <option value="standard">Standard</option>
                <option value="premium">Premium</option>
                <option value="gift-wrap">Gift Wrap</option>
              </select>
            </div>
          </div>

          <h2 style={{ marginBottom: '30px' }}>Price: ${item.price}</h2>

          <div style={{ display: 'flex', gap: '20px' }}>
            <button 
                onClick={() => navigate(-1)} 
                style={{ padding: '15px 30px', background: 'white', border: '1px solid black', borderRadius: '30px', cursor: 'pointer', fontSize: '1rem' }}
            >
                Go back
            </button>
            
            <button 
                style={{ padding: '15px 30px', background: '#333', color: 'white', border: 'none', borderRadius: '30px', cursor: 'pointer', fontSize: '1rem' }}
                onClick={() => alert(`Added ${item.manufacturer} to cart!`)}
            >
                Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;