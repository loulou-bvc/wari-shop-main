import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

import 'react-phone-input-2/lib/style.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import { createRoot } from 'react-dom/client';
import axios from 'axios';

import { ToastProvider } from '@/Contexts/ToastContext';
import Toast from '@/Components/Toast';
import { CartProvider } from '@/Contexts/CartContext';
import { AuthProvider } from '@/Contexts/AuthContext';
import { WishlistProvider } from '@/Contexts/WishlistContext';
import ChatWidget from '@/Components/Chatbot/ChatWidget.jsx'; // ✅ Chatbot ajouté

// ✅ Axios : cookies + CSRF
axios.defaults.withCredentials = true;
axios.get('/sanctum/csrf-cookie');

// ✅ Injection du token si présent
const token = localStorage.getItem('auth_token');
if (token) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx')
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(
            <ToastProvider>
                <AuthProvider>
                    <WishlistProvider>
                        <CartProvider>
                            <App {...props} />
                            <Toast />
                        </CartProvider>
                    </WishlistProvider>
                </AuthProvider>
            </ToastProvider>
        );
    },
    progress: {
        color: '#4B5563',
    },
});
