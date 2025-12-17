import React from 'react';
import { useNavigate } from 'react-router-dom';

const SuccessPage = () => {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: 'center', padding: '50px' }}>
      <h1 style={{ color: 'green', marginBottom: '20px' }}>Дякуємо за замовлення!</h1>
      <p style={{ fontSize: '18px', color: '#555' }}>
        Ваше замовлення успішно прийнято. Ми зв'яжемося з вами найближчим часом.
      </p>
      <img 
        src="https://cdn-icons-png.flaticon.com/512/190/190411.png" 
        alt="Success" 
        style={{ width: '100px', margin: '30px 0' }}
      />
      <div>
        <button 
          onClick={() => navigate('/')}
          style={{ 
            padding: '12px 25px', 
            backgroundColor: '#333', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer' 
          }}
        >
          На головну
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;