import React, { useState, useEffect } from 'react';
import ProductForm from '../components/ProductForm'; // Chú ý đường dẫn ../
import MainContent from '../components/MainContent';

function HomePage() {
  const [productList, setProductList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        // 1. Gọi API xịn (Lấy 12 sản phẩm đầu tiên)
        const response = await fetch('https://dummyjson.com/products?limit=12');
        const data = await response.json();

        // 2. Mapping lại dữ liệu (Quan trọng)
        // DummyJSON trả về một object có chứa mảng "products"
        const formattedData = data.products.map(item => ({
          id: item.id,
          name: item.title, // Tên sản phẩm
          // Giá USD đổi sang VND nhìn cho uy tín (x25000)
          price: (item.price * 25000).toLocaleString() + " VNĐ",
          img: item.thumbnail // Ảnh thật sản phẩm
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