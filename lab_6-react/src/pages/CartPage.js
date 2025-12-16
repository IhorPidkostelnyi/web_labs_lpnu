import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../redux/actions';
import PrimaryButton from '../components/PrimaryButton'; 
import { useNavigate } from 'react-router-dom';

const CartPage = () => {
  const cartItems = useSelector(state => state.cartItems);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: '40px', textAlign: 'center' }}>
        <h2>Ваш кошик порожній</h2>
        <button 
            onClick={() => navigate('/catalog')}
            style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}
        >
            Перейти до каталогу
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '40px 20px', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '30px', textAlign: 'center' }}>Shopping Cart</h1>
      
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
              <img src={item.image} alt={item.manufacturer} style={{ width: '80px', height: '80px', objectFit: 'contain' }} />
              <div>
                <h3 style={{ margin: '0 0 5px 0' }}>{item.manufacturer}</h3>
                <p style={{ margin: 0, color: '#666' }}>Ціна: ${item.price}</p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, justifyContent: 'center' }}>
              <button 
                onClick={() => dispatch(decrementQuantity(item.id))}
                style={{ width: '30px', height: '30px', cursor: 'pointer' }}
                disabled={item.quantity <= 1}
              >
                -
              </button>
              <span style={{ fontWeight: 'bold', width: '30px', textAlign: 'center' }}>{item.quantity}</span>
              <button 
                onClick={() => dispatch(incrementQuantity(item.id))}
                style={{ width: '30px', height: '30px', cursor: 'pointer' }}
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
                X
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '40px', textAlign: 'right', borderTop: '2px solid #eee', paddingTop: '20px' }}>
        <h2 style={{ fontSize: '1.8rem' }}>Total: ${totalPrice}</h2>
        <div style={{ marginTop: '20px' }}>
            <PrimaryButton onClick={() => alert('Checkout not implemented')}>Оформити замовлення</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default CartPage;