import axios from 'axios';

export const getCarts = async () => {
    const { data } = await axios.get('/api/carts');
    return data.carts;
};

export const getCart = async (cartId) => {
    const { data } = await axios.get(`/api/carts/${cartId}`);
    return data.cart;
};

export const createCart = async (name = 'Nouveau panier') => {
    const { data } = await axios.post('/api/carts', { name });
    return data.cart;
};

export const addToCart = async (cartId, productId) => {
    const { data } = await axios.post(`/api/carts/${cartId}/add/${productId}`);
    return data;
};

export const updateCartItem = async (cartId, productId, quantity) => {
    const { data } = await axios.put(`/api/carts/${cartId}/update/${productId}`, {
        quantity,
    });
    return data;
};

export const removeCartItem = async (cartId, productId) => {
    const { data } = await axios.delete(`/api/carts/${cartId}/remove/${productId}`);
    return data;
};

export const clearCart = async (cartId) => {
    const { data } = await axios.delete(`/api/carts/${cartId}/clear`);
    return data;
};

export const applyPromoCode = async (cartId, code) => {
    const { data } = await axios.post(`/api/carts/${cartId}/promo`, { code });
    return data;
};

export const removePromoCode = async (cartId) => {
    const { data } = await axios.delete(`/api/carts/${cartId}/promo`);
    return data;
};

export const mergeCarts = async (fromCartId, toCartId) => {
    const { data } = await axios.post(`/api/carts/merge/${fromCartId}/into/${toCartId}`);
    return data;
};
