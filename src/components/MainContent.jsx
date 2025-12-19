// src/components/MainContent.jsx
import Product from './Product';

// 1. Nhận props 'products' từ cha truyền xuống
function MainContent({ products }) {
    return (
        <main style={{ padding: '20px', backgroundColor: '#f9f9f9' }}>
            <h2 style={{ textAlign: 'center' }}>Danh sách sản phẩm</h2>
            
            <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
                {/* 2. Render danh sách dựa trên props nhận được */}
                {products.map((product) => (
                    <Product 
                        key={product.id} 
                        id={product.id}
                        img={product.img}
                        name={product.name}
                        price={product.price}
                    />
                ))}
            </div>
        </main>
    );
}

export default MainContent;