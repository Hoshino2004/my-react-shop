import React, { useState, useEffect } from 'react';
import ProductForm from '../components/ProductForm'; // Chú ý đường dẫn ../
import MainContent from '../components/MainContent';

function HomePage() {
  // --- Bê nguyên Logic từ App.jsx hôm qua sang đây ---
  const [productList, setProductList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=12');
        const data = await response.json();
        const formattedData = data.map(item => ({
          id: item.id,
          name: item.title.substring(0, 20) + "...",
          price: (item.id * 1000000).toLocaleString() + " VNĐ",
          img: item.thumbnailUrl
        }));
        setProductList(formattedData);
      } catch (error) {
        console.log("Lỗi:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddProduct = (newProduct) => {
    setProductList([newProduct, ...productList]);
  };
  // ---------------------------------------------------

  return (
    <div>
      <ProductForm onAdd={handleAddProduct} />
      {isLoading ? <p>Đang tải...</p> : <MainContent products={productList} />}
    </div>
  );
}

export default HomePage;