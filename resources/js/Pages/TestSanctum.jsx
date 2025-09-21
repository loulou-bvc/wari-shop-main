import React, { useEffect } from 'react';
import api from '@/lib/axios';

export default function TestAuth() {
    useEffect(() => {
        const testAuth = async () => {
            try {
                // 1. Récupérer le cookie CSRF
                await api.get('/sanctum/csrf-cookie');

                // 2. Authentification
                await api.post('/login', {
                    email: "user@example.com",
                    password: "password"
                });

                // 3. Accès à l'API protégée
                const { data } = await api.get('/api/carts');
                console.log('✅ Panier:', data);
            } catch (error) {
                console.error('❌ Erreur:', {
                    status: error.response?.status,
                    data: error.response?.data,
                    config: error.config
                });
            }
        };
        testAuth();
    }, []);

    return <div>Test en cours...</div>;
}
