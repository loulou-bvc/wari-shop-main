import React, { useEffect, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, usePage, router } from '@inertiajs/react';
import { toast } from 'react-hot-toast';
import axios from 'axios';
import CartItem from '@/Components/CartItem';
import { useTranslation } from 'react-i18next';

export default function CartShowPage() {
    const { t } = useTranslation();
    const { cartId } = usePage().props;
    const [cart, setCart] = useState(null);
    const [detailedItems, setDetailedItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [promoCode, setPromoCode] = useState('');

    const fetchCart = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`/api/carts/${cartId}`);
            const cartData = response.data.cart;
            setCart(cartData);

            const items = cartData.items ?? [];
            const ids = items.map(i => i.product_id);

            const productResponse = await axios.get('/api/products', {
                params: { ids: ids.join(',') }
            });

            const productList = Array.isArray(productResponse.data)
                ? productResponse.data
                : productResponse.data.products || [];

            const enrichedItems = items.map(item => ({
                ...item,
                product: productList.find(p => p.id == item.product_id) || null
            }));

            setDetailedItems(enrichedItems);
        } catch (err) {
            toast.error(t('Erreur chargement du panier'));
            setCart(null);
        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        fetchCart();
    }, [cartId]);

    const handleQuantityChange = async (productId, quantity) => {
        if (quantity < 1) return;
        try {
            await axios.post(`/api/carts/${cartId}/update`, { productId, quantity });
            fetchCart();
        } catch {
            toast.error(t("Erreur de mise à jour"));
        }
    };

    const handleRemove = async (productId) => {
        try {
            await axios.delete(`/api/carts/${cartId}/remove/${productId}`);
            fetchCart();
        } catch {
            toast.error(t("Erreur suppression produit"));
        }
    };

    const handleApplyPromo = async () => {
        try {
            await axios.post(`/api/carts/${cartId}/promo`, { code: promoCode });
            setPromoCode('');
            fetchCart();
            toast.success(t("Code promo appliqué"));
        } catch {
            toast.error(t("Code promo invalide"));
        }
    };

    const handleRemovePromo = async () => {
        await axios.delete(`/api/carts/${cartId}/promo`);
        fetchCart();
    };

    const handleClear = async () => {
        if (confirm(t("Vider le panier ?"))) {
            await axios.delete(`/api/carts/${cartId}`);
            router.visit('/cart');
        }
    };

    const total = detailedItems.reduce((sum, item) => {
        if (!item.product) return sum;
        const unitPrice = item.product.promo && item.product.discounted_price
            ? parseFloat(item.product.discounted_price)
            : parseFloat(item.product.price_ttc || item.product.final_price || 0);
        return sum + unitPrice * item.quantity;
    }, 0);

    const taxes = total * 0.02;
    const discount = cart?.promo_code?.type === 'percentage'
        ? total * (cart.promo_code.value / 100)
        : Number(cart?.discount || 0);
    const totalWithTaxes = total + taxes - discount;

    return (
        <AppLayout>
            <Head title={t('Panier')} />
            <div className="max-w-7xl mx-auto px-4 py-10">
                <h1 className="text-3xl font-bold mb-6">{t('Panier')}: {cart?.name}</h1>

                {loading ? (
                    <div className="text-center py-20">🔄 {t('Chargement du panier...')}</div>
                ) : detailedItems.length === 0 ? (
                    <p className="text-gray-600 mb-10">{t('Ce panier est vide.')}</p>
                ) : (
                    <>
                        <div className="space-y-4 mb-8">
                            {detailedItems.map(item => (
                                <CartItem
                                    key={item.product_id}
                                    item={item}
                                    onQuantityChange={(qty) => handleQuantityChange(item.product_id, qty)}
                                    onRemove={() => handleRemove(item.product_id)}
                                />
                            ))}
                        </div>

                        <div className="mb-6">
                            <input
                                type="text"
                                className="border px-3 py-2 rounded w-1/2"
                                value={promoCode}
                                placeholder={t("Code promo")}
                                onChange={(e) => setPromoCode(e.target.value)}
                            />
                            <button
                                onClick={handleApplyPromo}
                                className="ml-2 bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                {t("Appliquer")}
                            </button>
                            {cart?.promo_code && (
                                <button
                                    onClick={handleRemovePromo}
                                    className="ml-4 text-red-500 text-sm"
                                >
                                    ✕ {t("Retirer le code promo")}
                                </button>
                            )}
                        </div>

                        <div className="border-t pt-4 space-y-1">
                            <p>{t("Sous-total")}: {total.toFixed(2)} €</p>
                            <p>{t("Livraison")}: {t("À calculer")}</p>
                            <p>{t("Taxes (2%)")}: {taxes.toFixed(2)} €</p>
                            {discount > 0 && <p>{t("Réduction")}: -{discount.toFixed(2)} €</p>}
                            <p className="text-lg font-bold mt-2">
                                {t("Total TTC")}: {totalWithTaxes.toFixed(2)} €
                            </p>
                        </div>

                        <div className="mt-6 flex justify-between">
                            <button onClick={handleClear} className="text-red-600 underline text-sm">
                                {t("Vider ce panier")}
                            </button>
                            <button
                                className="bg-green-600 text-white px-6 py-2 rounded"
                                onClick={() => router.visit(`/checkout/shipping?cart=${cartId}`)}
                            >
                                {t("Passer la commande")}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </AppLayout>
    );
}
