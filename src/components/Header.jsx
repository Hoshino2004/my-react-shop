import React, { useContext } from 'react'; // 1. Import useContext
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext'; // 2. Import kho

function Header() {
    // 3. Mở kho lấy dữ liệu
    const { cartItems } = useContext(CartContext);

    return (
        <header style={{ backgroundColor: '#282c34', padding: '20px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Shop React</h2>
            <nav>
                <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Trang chủ</Link>

                {/* Bọc cái nút giỏ hàng bằng Link */}
                <Link to="/cart" style={{ textDecoration: 'none' }}>
                    <span style={{ backgroundColor: 'white', color: '#282c34', padding: '5px 10px', borderRadius: '20px', fontWeight: 'bold' }}>
                        Giỏ hàng: {cartItems.length}
                    </span>
                </Link>
            </nav>
        </header>
    );
}

export default Header;