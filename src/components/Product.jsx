import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Nhớ import Link

// 1. Nhận thêm prop id
function Product({ id, img, name, price }) {
    // ... logic state cũ giữ nguyên
    const [quantity, setQuantity] = useState(0);
    const handleBuy = () => setQuantity(quantity + 1);

    return (
        <div style={{ /* style cũ */ border: '1px solid #ddd', borderRadius: '8px', padding: '15px', width: '200px', textAlign: 'center', margin: '10px' }}>

            {/* 2. Bọc ảnh bằng Link để bấm vào ảnh là sang trang chi tiết */}
            <Link to={`/product/${id}`}>
                <img src={img} alt={name} style={{ width: '100%', borderRadius: '5px', cursor: 'pointer' }} />
            </Link>

            <h3 style={{ fontSize: '18px', margin: '10px 0' }}>
                {/* 3. Bọc tên bằng Link */}
                <Link to={`/product/${id}`} style={{ textDecoration: 'none', color: '#333' }}>
                    {name}
                </Link>
            </h3>

            <p style={{ color: 'red', fontWeight: 'bold' }}>{price} VNĐ</p>

            {/* ... Phần nút mua và số lượng giữ nguyên ... */}
            <p>Đã thêm: <b>{quantity}</b></p>
            <button onClick={handleBuy} style={{ /* style cũ */ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px' }}>
                Mua ngay
            </button>
        </div>
    );
}

export default Product;