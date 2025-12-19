// src/components/ProductForm.jsx
import React, { useState } from 'react';

// 1. Nhận prop 'onAdd' (đây là cái hàm do cha cung cấp)
function ProductForm({ onAdd }) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        
        if (!name || !price) return alert("Vui lòng nhập đủ thông tin!");

        // 2. Đóng gói dữ liệu thành Object
        const newProduct = {
            id: Date.now(), // Tạo ID ngẫu nhiên bằng thời gian hiện tại
            name: name,
            price: price,
            img: "https://via.placeholder.com/150" // Ảnh mặc định (vì form chưa cho up ảnh)
        };

        // 3. GỌI HÀM CỦA CHA để gửi dữ liệu lên
        onAdd(newProduct);

        // Reset form
        setName('');
        setPrice('');
    };

    // ... (Phần return giữ nguyên như hôm qua, chỉ nhớ thay đổi dòng handleSubmit)
    return (
        <div style={{ margin: '20px', padding: '20px', border: '2px dashed #007bff', borderRadius: '10px' }}>
            <h3>Thêm sản phẩm mới</h3>
            <form onSubmit={handleSubmit}>
                {/* ... Các ô input giữ nguyên ... */}
                <div style={{ marginBottom: '10px' }}>
                    <label>Tên sản phẩm: </label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Giá sản phẩm: </label>
                    <input type="text" value={price} onChange={(e) => setPrice(e.target.value)} />
                </div>
                <button type="submit">Thêm ngay</button>
            </form>
        </div>
    );
}

export default ProductForm;