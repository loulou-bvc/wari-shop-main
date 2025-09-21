import React, { createContext, useContext, useState } from 'react';
import Toast from '@/Components/Toast.jsx';

const ToastContext = createContext();

export function ToastProvider({ children }) {
    const [message, setMessage] = useState('');

    const showToast = (msg) => {
        setMessage(msg);
        setTimeout(() => setMessage(''), 3000);
    };

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <Toast message={message} />
        </ToastContext.Provider>
    );
}

export const useToast = () => useContext(ToastContext);
