// src/Contexts/CartContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [carts, setCarts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCartId, setSelectedCartId] = useState(null);

    const fetchCarts = async () => {
        if (!user) {
            setCarts([]);
            setSelectedCartId(null);
            setLoading(false);
            return;
        }

        try {
            const res = await axios.get('/api/carts');
            const fetchedCarts = res.data.carts || [];
            setCarts(fetchedCarts);

            if (fetchedCarts.length === 1) {
                setSelectedCartId(fetchedCarts[0].id);
            }
        } catch {
            toast.error("Erreur lors du chargement des paniers");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCarts();
    }, [user]);

    const createCart = async (name) => {
        try {
            const res = await axios.post('/api/carts', { name });
            const newCart = res.data.cart;
            setCarts(prev => [...prev, newCart]);
            setSelectedCartId(newCart.id);
            return newCart;
        } catch {
            toast.error("Erreur création panier");
            return null;
        }
    };

    const selectCart = (id) => {
        setSelectedCartId(id);
    };

    const selectedCart = carts.find(cart => cart.id === selectedCartId) || null;

    return (
        <CartContext.Provider
            value={{
                carts,
                loading,
                createCart,
                selectedCartId,
                selectedCart,
                selectCart,
                fetchCarts, // 🔥 C’est cette ligne qui manquait !
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
