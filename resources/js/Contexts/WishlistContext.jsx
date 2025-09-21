// src/Contexts/WishlistContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AuthContext } from './AuthContext';

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
    const { user } = useContext(AuthContext);
    const [wishlists, setWishlists] = useState([]);
    const [wishlistCount, setWishlistCount] = useState(0);

    const fetchWishlists = async () => {
        if (!user) return;

        try {
            const { data } = await axios.get('/api/wishlists');
            setWishlists(data.wishlists);
            setWishlistCount(
                data.wishlists.reduce((sum, wl) => sum + wl.items.length, 0)
            );
        } catch {
            setWishlists([]);
            setWishlistCount(0);
        }
    };

    useEffect(() => {
        fetchWishlists();
    }, [user]);

    return (
        <WishlistContext.Provider value={{ wishlists, wishlistCount, fetchWishlists }}>
            {children}
        </WishlistContext.Provider>
    );
};

export const useWishlist = () => useContext(WishlistContext);
export { WishlistContext };

