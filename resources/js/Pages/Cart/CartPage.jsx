import React, { useEffect, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import useCart from '@/hooks/useCart';
import CartItem from '@/Components/CartItem';
import axios from 'axios';
import { toast } from 'react-hot-toast';

export default function CartPage() {
    const { selectedCart } = useCart();
    const [detailedItems, setDetailedItems] = useState([]);
    const [promoCode, setPromoCode] = useState('');
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        fetchProductDetails();
    }, [selectedCart?.items]);

    const fetchProductDetails = async () => {
        if (!selectedCart?.items?.length) return setDetailedItems([]);

        const ids = selectedCart.items.map(item => item.product_id);

        try {
            const response = await axios.get('/api/products', {
                params: { ids: ids.join(',') },
            });

            const products = Array.isArray(response.data)
                ? response.data
                : response.data.data;

            const mapped = selectedCart.items.map(item => {
                const product = products.find(p => p.id === item.product_id);
                return {
                    ...item,
                    product,
                };
            });

            setDetailedItems(mapped);
        } catch (error) {
            console.error("❌ Erreur récupération produits fournisseur :", error);
            setDetailedItems([]);
        }
    };

    const handleRemove = async (productId) => {
        if (!selectedCart) return;
        try {
            await axios.delete(`/api/carts/${selectedCart.id}/remove/${productId}`);
            fetchProductDetails();
            toast.success("Produit retiré du panier");
        } catch (err) {
            toast.error("Erreur lors de la suppression");
        }
    };

    const applyPromo = async () => {
        if (!selectedCart) return;
        setLoading(true);
        try {
            await axios.post(`/api/carts/${selectedCart.id}/promo`, { code: promoCode });
            toast.success('Code promo appliqué');
            setPromoCode('');
            setErrors({});
            fetchProductDetails();
        } catch (err) {
            setErrors(err.response?.data?.errors || {});
            toast.error("Erreur promo");
        } finally {
            setLoading(false);
        }
    };

    const total = detailedItems.reduce((sum, item) => {
        const price = item.product?.promo && item.product?.discounted_price
            ? item.product.discounted_price
            : item.product?.price || 0;
        return sum + (price * item.quantity);
    }, 0);

    const savings = detailedItems.reduce((sum, item) => {
        if (item.product?.promo && item.product?.discounted_price) {
            const diff = item.product.price - item.product.discounted_price;
            return sum + (diff * item.quantity);
        }
        return sum;
    }, 0);

    if (!selectedCart) {
        return (
            <AppLayout>
                <Head title="Votre panier" />
                <div className="max-w-4xl mx-auto p-6">
                    <h1 className="text-3xl font-bold mb-6">Votre panier</h1>
                    <p className="text-gray-600">Aucun panier sélectionné.</p>
                    <Link href={route('products.index')} className="text-blue-500 hover:underline">
                        ← Continuer mes achats
                    </Link>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout>
            <Head title={`Votre panier - ${selectedCart.name}`} />
            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">🛒 {selectedCart.name}</h1>

                {detailedItems.length === 0 ? (
                    <p className="text-gray-600">Ce panier est vide.</p>
                ) : (
                    <div className="space-y-4">
                        {detailedItems.map((item) => (
                            <CartItem key={item.product_id} item={item} onRemove={handleRemove} />
                        ))}

                        <div className="text-right mt-8 space-y-3">
                            <p className="text-lg font-semibold">
                                Total : <span className="text-blue-600">{total.toFixed(2)} €</span>
                            </p>

                            {savings > 0 && (
                                <p className="text-sm text-green-600">
                                    Vous économisez {savings.toFixed(2)} €
                                </p>
                            )}

                            <button className="mt-4 bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition">
                                Passer la commande
                            </button>

                            <div className="mt-8">
                                <label htmlFor="promo" className="block text-sm font-medium text-gray-700">
                                    Code promo :
                                </label>
                                <div className="flex mt-1">
                                    <input
                                        type="text"
                                        id="promo"
                                        className="border rounded-l px-3 py-2 w-full"
                                        value={promoCode}
                                        onChange={(e) => setPromoCode(e.target.value)}
                                        disabled={loading}
                                    />
                                    <button
                                        onClick={applyPromo}
                                        type="button"
                                        className="bg-blue-600 text-white px-4 rounded-r hover:bg-blue-700 transition"
                                        disabled={loading}
                                    >
                                        {loading ? '...' : 'Appliquer'}
                                    </button>
                                </div>
                                {errors.code && (
                                    <p className="text-sm text-red-600 mt-1">{errors.code}</p>
                                )}
                            </div>
                        </div>
                    </div>
                )}

                <div className="mt-10">
                    <Link href={route('products.index')} className="text-blue-500 hover:underline">
                        ← Continuer mes achats
                    </Link>
                </div>
            </div>
        </AppLayout>
    );
}
