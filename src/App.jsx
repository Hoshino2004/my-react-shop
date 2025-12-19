import React from 'react';
import { Routes, Route } from 'react-router-dom'; // 1. Import Router
import './App.css';

// Import các thành phần
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ContactPage from './pages/ContactPage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';

function App() {
  return (
    <div>
      <Header />

      {/* 2. Khu vực thay đổi nội dung (Dynamic Content) */}
      <Routes>
        {/* Khi đường dẫn là / thì hiện HomePage */}
        <Route path="/" element={<HomePage />} />

        {/* Khi đường dẫn là /contact thì hiện ContactPage */}
        <Route path="/contact" element={<ContactPage />} />

        {/* --- ROUTE ĐỘNG --- */}
        {/* Dấu :id nghĩa là chỗ này điền số gì cũng được */}
        <Route path="/product/:id" element={<ProductDetailPage />} />

        {/* Thêm dòng này */}
        <Route path="/cart" element={<CartPage />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;