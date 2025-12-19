import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom'; // 1. Import useParams

function ProductDetailPage() {
    // 2. Lấy ID từ trên thanh địa chỉ xuống (Ví dụ URL là /product/5 thì id = 5)
    const { id } = useParams(); 

    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // 3. Gọi API lấy chi tiết sản phẩm theo ID
    useEffect(() => {
        const fetchProductDetail = async () => {
            try {
                // Gọi đúng API của thằng ID đó
                const response = await fetch(`https://jsonplaceholder.typicode.com/photos/${id}`);
                const data = await response.json();
                
                // Giả lập thông tin thêm vì API này hơi ít trường
                const formattedProduct = {
                    id: data.id,
                    name: data.title,
                    price: (data.id * 1000000).toLocaleString() + " VNĐ",
                    img: data.url, // Lấy ảnh to (url) thay vì ảnh nhỏ (thumbnailUrl)
                    description: `Đây là mô tả chi tiết cho sản phẩm số ${data.id}. Sản phẩm này rất xịn, mua ngay kẻo hết!`
                };

                setProduct(formattedProduct);
            } catch (error) {
                console.log("Lỗi:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProductDetail();
    }, [id]); // Chạy lại nếu id thay đổi

    if (isLoading) return <h2 style={{textAlign: 'center'}}>⏳ Đang tải chi tiết...</h2>;
    
    if (!product) return <h2 style={{textAlign: 'center'}}>❌ Không tìm thấy sản phẩm!</h2>;

    return (
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
            {/* Nút quay lại */}
            <Link to="/" style={{ textDecoration: 'none', color: '#007bff', marginBottom: '20px', display: 'inline-block' }}>
                &larr; Quay lại trang chủ
            </Link>

            <div style={{ display: 'flex', gap: '40px', marginTop: '20px' }}>
                <img src={product.img} alt={product.name} style={{ width: '400px', borderRadius: '10px' }} />
                <div>
                    <h2 style={{ color: '#333' }}>{product.name}</h2>
                    <p style={{ color: 'red', fontSize: '24px', fontWeight: 'bold' }}>{product.price}</p>
                    <p style={{ lineHeight: '1.6', color: '#555' }}>{product.description}</p>
                    <button style={{ 
                        marginTop: '20px', 
                        padding: '10px 20px', 
                        backgroundColor: 'green', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '5px', 
                        fontSize: '16px',
                        cursor: 'pointer' 
                    }}>
                        Thêm vào giỏ hàng
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetailPage;