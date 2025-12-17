// src/pages/ItemPage.js
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux'; 
import { addToCart } from '../redux/actions'; 
import Loader from '../components/Loader';
import { fetchTreeById } from '../api'; 

const ItemPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  
  const [count, setCount] = useState(1);
  const [selectedOption, setSelectedOption] = useState('standard');

  useEffect(() => {
    const loadItem = async () => {
      setLoading(true);
      try {
        const data = await fetchTreeById(id);
        setItem(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    loadItem();
  }, [id]);

  const handleAddToCart = () => {
    if (item) {
        dispatch(addToCart(item, parseInt(count)));
        alert(`Додано в кошик: ${item.manufacturer} (${count} шт.)`);
    }
  };

  if (loading) return <Loader />;
  
  if (!item) {
    return <div style={{ padding: '50px', textAlign: 'center' }}>Item not found</div>;
  }

  return (
    <div className="item-page" style={{ padding: '40px 20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
        
        <div style={{ flex: '1 1 400px', backgroundColor: '#f0f0f0', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '400px', borderRadius: '8px' }}>
          <img 
            src={item.image} 
            alt={item.manufacturer} 
            style={{ maxWidth: '100%', maxHeight: '500px', objectFit: 'contain', borderRadius: '8px' }} 
          />
        </div>

        <div style={{ flex: '1 1 400px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{item.manufacturer}</h1>
          
          <div style={{ color: '#666', lineHeight: '1.6', marginBottom: '30px' }}>
            <p style={{ marginBottom: '10px', fontWeight: 'bold' }}>{item.description}</p>
            <p>
              Опис завантажено з сервера. Ця модель виготовлена за сучасною технологією...
            </p>
          </div>

          <div style={{ display: 'flex', gap: '20px', marginBottom: '30px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Кількість</label>
              <input 
                type="number" 
                min="1"
                value={count} 
                onChange={(e) => setCount(e.target.value)}
                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: '100px' }} 
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <label style={{ fontWeight: 'bold', marginBottom: '5px' }}>Комплектація</label>
              <select 
                value={selectedOption} 
                onChange={(e) => setSelectedOption(e.target.value)}
                style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '4px', width: '150px' }}
              >
                <option value="standard">Стандарт</option>
                <option value="premium">Преміум</option>
              </select>
            </div>
          </div>

          <h2 style={{ marginBottom: '30px' }}>Price: ${item.price}</h2>

          <div style={{ display: 'flex', gap: '20px' }}>
            <button 
                onClick={() => navigate(-1)} 
                style={{ padding: '15px 30px', background: 'white', border: '1px solid black', borderRadius: '30px', cursor: 'pointer' }}
            >
                Назад
            </button>
            <button 
                style={{ padding: '15px 30px', background: '#333', color: 'white', border: 'none', borderRadius: '30px', cursor: 'pointer' }}
                onClick={handleAddToCart}
            >
                В кошик
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemPage;