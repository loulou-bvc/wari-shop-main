import { useContext } from 'react';
import { CartContext } from '../Contexts/CartContext';

export default function useCart() {
    const {
        carts,
        selectedCartId,
        selectedCart,
        selectCart,
        createCart,
        removeCart,
        updateCart,
    } = useContext(CartContext);

    if (!carts) {
        throw new Error('useCart doit être utilisé dans un CartProvider');
    }

    return {
        carts,
        selectedCartId,
        selectedCart,
        selectCart,
        createCart,
        removeCart,
        updateCart,
    };
}
