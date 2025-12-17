import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

const Layout = () => {
  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail'); 

  const handleLogout = () => {
    localStorage.removeItem('userEmail');
    navigate('/login');
  };

  return (
    <div className="app-container"> 
      <Header />
      
      {userEmail && (
        <div style={{ 
          display: 'flex', 
          justifyContent: 'flex-end', 
          alignItems: 'center', 
          padding: '10px 20px', 
          backgroundColor: '#f9f9f9',
          borderBottom: '1px solid #eee' 
        }}>
          <span style={{ marginRight: '15px', color: '#555', fontSize: '14px' }}>
            {userEmail}
          </span>
          <button 
            onClick={handleLogout}
            style={{ 
              cursor: 'pointer', 
              background: 'white', 
              border: '1px solid #ccc', 
              padding: '5px 15px',
              borderRadius: '4px',
              fontSize: '12px'
            }}
          >
            Sign Out
          </button>
        </div>
      )}

      <main>
        <Outlet /> 
      </main>
      
      <Footer />
    </div>
  );
};

export default Layout;