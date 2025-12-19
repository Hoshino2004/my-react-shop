import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

function CartPage() {
    const { cartItems, removeFromCart } = useContext(CartContext);

    // Tính tổng tiền (Logic hơi JS thuần tí)
    // Vì giá tiền đang là chuỗi "500.000 VNĐ", ta phải cắt chữ VNĐ đi, xóa dấu chấm, ép kiểu về số rồi cộng
    const totalPrice = cartItems.reduce((total, item) => {
        // item.price là "20.000.000 VNĐ"
        const priceNumber = parseInt(item.price.replace(/\./g, '').replace(' VNĐ', '')); 
        return total + priceNumber;
    }, 0);

    if (cartItems.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '50px' }}>
                <h2>Giỏ hàng trống trơn! 😢</h2>
                <Link to="/" style={{ color: 'blue' }}>Quay lại mua sắm</Link>
            </div>
        );
    }

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            <h2>Giỏ hàng của bạn ({cartItems.length} sản phẩm)</h2>
            
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                <thead>
                    <tr style={{ borderBottom: '1px solid #ddd', textAlign: 'left' }}>
                        <th style={{ padding: '10px' }}>Sản phẩm</th>
                        <th>Giá</th>
                        <th>Hành động</th>
                    </tr>
                </thead>
                <tbody>
                    {cartItems.map((item, index) => (
                        <tr key={index} style={{ borderBottom: '1px solid #eee' }}>
                            <td style={{ padding: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <img src={item.img} alt={item.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '5px' }} />
                                {item.name}
                            </td>
                            <td style={{ color: 'red', fontWeight: 'bold' }}>{item.price}</td>
                            <td>
                                <button 
                                    onClick={() => removeFromCart(item.id)}
                                    style={{ backgroundColor: '#ff4757', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}
                                >
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div style={{ marginTop: '20px', textAlign: 'right' }}>
                <h3>Tổng tiền: <span style={{ color: 'red' }}>{totalPrice.toLocaleString()} VNĐ</span></h3>
                <button style={{ backgroundColor: 'green', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', fontSize: '16px', cursor: 'pointer' }}>
                    Thanh toán ngay
                </button>
            </div>
        </div>
    );
}

export default CartPage;