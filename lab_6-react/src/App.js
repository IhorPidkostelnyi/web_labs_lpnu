import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import ItemPage from './pages/ItemPage'; 
import './App.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="catalog" element={<CatalogPage />} />
        <Route path="catalog/:id" element={<ItemPage />} /> 
        <Route path="cart" element={
          <div style={{ padding: '40px', textAlign: 'center' }}>
            <h2>Cart Page</h2>
            <p>This page is not implemented yet.</p>
          </div>
        } />
      </Route>
    </Routes>
  );
}

export default App;