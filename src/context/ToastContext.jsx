import React, { createContext, useState } from 'react';
import '../Toast.css'; // Nhớ import CSS

export const ToastContext = createContext();

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    // Hàm tạo thông báo mới
    const addToast = (message, type = 'success') => {
        const id = Date.now(); // Tạo ID ngẫu nhiên
        const newToast = { id, message, type };

        // Thêm vào mảng
        setToasts((prev) => [...prev, newToast]);

        // Tự động xóa sau 3 giây (Auto-dismiss)
        setTimeout(() => {
            removeToast(id);
        }, 3000);
    };

    // Hàm xóa thông báo
    const removeToast = (id) => {
        setToasts((prev) => prev.filter(toast => toast.id !== id));
    };

    const value = { addToast };

    return (
        <ToastContext.Provider value={value}>
            {children}

            {/* --- PHẦN GIAO DIỆN (Nằm luôn trong Provider) --- */}
            <div className="toast-container">
                {toasts.map((toast) => (
                    <div key={toast.id} className={`toast ${toast.type}`}>
                        {toast.type === 'success' && '✅'}
                        {toast.type === 'error' && '❌'}
                        {toast.type === 'info' && 'ℹ️'}
                        <span>{toast.message}</span>
                    </div>
                ))}
            </div>

        </ToastContext.Provider>
    );
};