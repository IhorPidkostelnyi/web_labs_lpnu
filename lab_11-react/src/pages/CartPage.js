import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom'; 
import { incrementQuantity, decrementQuantity, removeFromCart } from '../redux/actions';

const CartPage = () => {
  const cartItems = useSelector(state => state.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: '60px 20px', textAlign: 'center' }}>
        <h2>Ваш кошик порожній</h2>
        <p style={{ color: '#666', marginBottom: '20px' }}>Схоже, ви ще нічого не додали.</p>
        <button 
            onClick={() => navigate('/catalog')}
            style={{ 
              padding: '12px 25px', 
              backgroundColor: '#333', 
              color: 'white', 
              border: 'none', 
              borderRadius: '5px', 
              cursor: 'pointer',
              fontSize: '16px'
            }}
        >
            Перейти до каталогу
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px', textAlign: 'center' }}>Кошик</h1>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {cartItems.map(item => (
          <div key={item.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'space-between', 
              padding: '20px', 
              border: '1px solid #eee', 
              borderRadius: '8px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 2 }}>
              <img 
                src={item.image} 
                alt={item.manufacturer} 
                style={{ width: '80px', height: '80px', objectFit: 'contain' }} 
              />
              <div>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>{item.manufacturer}</h3>
                <p style={{ margin: 0, color: '#666' }}>Ціна за шт: ${item.price}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, justifyContent: 'center' }}>
              <button 
                onClick={() => dispatch(decrementQuantity(item.id))}
                disabled={item.quantity <= 1}
                style={{ width: '30px', height: '30px', cursor: 'pointer', border: '1px solid #ccc', background: '#fff' }}
              >
                -
              </button>
              <span style={{ fontWeight: 'bold', width: '30px', textAlign: 'center' }}>{item.quantity}</span>
              <button 
                onClick={() => dispatch(incrementQuantity(item.id))}
                style={{ width: '30px', height: '30px', cursor: 'pointer', border: '1px solid #ccc', background: '#fff' }}
              >
                +
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1, justifyContent: 'flex-end' }}>
              <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>${item.price * item.quantity}</span>
              <button 
                onClick={() => dispatch(removeFromCart(item.id))}
                style={{ 
                    padding: '8px 15px', 
                    backgroundColor: '#ff4444', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px', 
                    cursor: 'pointer' 
                }}
              >
                ✕
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '40px', textAlign: 'right', borderTop: '2px solid #eee', paddingTop: '20px' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Всього до сплати: ${totalPrice}</h2>
        <div>
            <button 
                onClick={() => navigate('/checkout')} 
                style={{ 
                    padding: '15px 40px', 
                    backgroundColor: '#28a745', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '5px', 
                    cursor: 'pointer',
                    fontSize: '18px',
                    fontWeight: 'bold'
                }}
            >
                Оформити замовлення
            </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;