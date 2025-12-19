import React from 'react';
import { Link } from 'react-router-dom'; // Import Link

function Header() {
    return (
        <header style={{ backgroundColor: '#282c34', padding: '20px', color: 'white', display: 'flex', justifyContent: 'space-between' }}>
            <h2>Shop React</h2>
            <nav>
                {/* Dùng Link thay cho a href */}
                <Link to="/" style={{ color: 'white', marginRight: '20px', textDecoration: 'none' }}>Trang chủ</Link>
                <Link to="/contact" style={{ color: 'white', textDecoration: 'none' }}>Liên hệ</Link>
            </nav>
        </header>
    );
}

export default Header;