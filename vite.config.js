import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    server: {
        host: '0.0.0.0',
        port: 5173,
        hmr: {
            host: 'localhost',
            port: 5173,
            protocol: 'ws',
        },
        proxy: {
            // tous les appels /api/... depuis Vite seront redirigés vers Laravel
            '/api': {
                target: 'http://laravel_nginx',   // ← nom du service Nginx dans Docker
                changeOrigin: true,
                secure: false,
            },
        },
    },
    define: {
        'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV),
        'process.env': process.env
    }
});
