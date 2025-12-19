import React, { createContext, useState, useEffect, useContext } from 'react'; // 1. Import useEffect
import { ToastContext } from './ToastContext'; // Import ToastContext

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    // 2. Sửa useState: Lấy dữ liệu từ LocalStorage (Lazy Initialization)
    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("myCart");
        if (savedCart) {
            return JSON.parse(savedCart); // Nếu có hàng cũ thì lấy ra dùng
        } else {
            return []; // Nếu chưa có thì giỏ hàng rỗng
        }
    });

    // 3. Dùng useEffect để TỰ ĐỘNG LƯU mỗi khi giỏ hàng thay đổi
    useEffect(() => {
        localStorage.setItem("myCart", JSON.stringify(cartItems));
    }, [cartItems]); // <- Dependency Array: cartItems thay đổi là chạy

    // 1. Lấy hàm addToast từ kho Toast
    const { addToast } = useContext(ToastContext);

    const addToCart = (product) => {
        // (Nâng cao: Kiểm tra trùng lặp)
        // Nếu sản phẩm đã có trong giỏ rồi thì thôi, hoặc tăng số lượng (ở bài này ta cứ cho thêm thoải mái)
        setCartItems((prevItems) => [...prevItems, product]);
        
        // 2. Thay alert bằng addToast
        // alert(`Đã thêm ${product.name} vào giỏ!`); -> Xóa dòng này
        addToast(`Đã thêm ${product.name} vào giỏ hàng!`, 'success');
    };

    const removeFromCart = (productId) => {
        // Hàm xóa giữ nguyên
        setCartItems((prevItems) => prevItems.filter(item => item.id !== productId));

        addToast(`Đã xóa sản phẩm!`, 'error');
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};