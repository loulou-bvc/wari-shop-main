import React, { useState, useContext } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import ProductCarousel from "@/Components/ProductCarousel.jsx";
import CartDrawer from '@/Components/CartDrawer';
import WishlistButton from '@/Components/WishlistButton';
import CartSelectorModal from '@/Components/CartSelectorModal';
import { addToCart } from '@/api/cartApi';
import { useTranslation } from 'react-i18next';
import { Head, Link } from '@inertiajs/react';
import { toast } from 'react-hot-toast';
import { CartContext } from '@/Contexts/CartContext';

export default function Show({ product, isInWishlist }) {
    const { t } = useTranslation();
    const [showDrawer, setShowDrawer] = useState(false);
    const [showSelector, setShowSelector] = useState(false);
    const basePrice = parseFloat(product.price_ttc || product.final_price || 0);
    const discounted = parseFloat(product.discounted_price || 0);


    const {
        carts,
        selectedCartId,
        selectedCart,
        selectCart,
        createCart,
    } = useContext(CartContext);

    const handleAddToCart = async () => {
        try {
            let cartId = selectedCartId;

            if (!carts.length) {
                const newCart = await createCart('Mon panier');
                cartId = newCart.id;
            } else if (carts.length === 1) {
                cartId = carts[0].id;
                selectCart(cartId);
            } else if (!selectedCartId) {
                setShowSelector(true);
                return;
            }

            await addToCart(cartId, product.id);
            toast.success(t('Produit ajouté au panier'));
            setShowDrawer(true);
        } catch (error) {
            toast.error(t("Erreur lors de l'ajout au panier"));
            console.error(error);
        }
    };

    return (
        <AppLayout>
            <Head title={t(product.name, { defaultValue: product.name })} />
            <CartDrawer open={showDrawer} onClose={setShowDrawer} />
            {showSelector && (
                <CartSelectorModal
                    onClose={() => setShowSelector(false)}
                    onSelect={async (id) => {
                        selectCart(id);
                        await addToCart(id, product.id);
                        toast.success(t('Produit ajouté'));
                        setShowSelector(false);
                        setShowDrawer(true);
                    }}
                />
            )}
            <div className="max-w-7xl mx-auto px-6 py-10">
                <Link
                    href={route('products.index')}
                    className="text-blue-600 hover:underline text-sm mb-6 inline-block"
                >
                    ← {t('Retour à la boutique')}
                </Link>

                <div className="grid md:grid-cols-2 gap-10">
                    <div>
                        <img
                            src={product.image_url}
                            alt={product.name}
                            className="w-full rounded-lg shadow-md object-cover h-[500px]"
                        />
                    </div>

                    <div className="space-y-6">
                        <h1 className="text-4xl font-bold text-gray-900">
                            {t(product.name, { defaultValue: product.name })}
                        </h1>

                        {product.promo && product.discounted_price ? (
                            <div>
                                <p className="text-xl text-gray-400 line-through">
                                    {basePrice.toFixed(2)} €
                                </p>
                                <p className="text-2xl text-green-700 font-bold">
                                    {discounted.toFixed(2)} €
                                </p>
                                <span className="inline-block mt-1 text-sm font-semibold text-red-500">
            -{Math.round(100 - (discounted / basePrice) * 100)}%
        </span>
                            </div>
                        ) : (
                            <p className="text-2xl text-green-700 font-semibold">
                                {basePrice.toFixed(2)} €
                            </p>
                        )}



                        <div className="bg-gray-50 border border-gray-200 p-4 rounded text-sm text-gray-700">
                            🚚 {t('Livraison offerte dès 50€ d’achat — 🔁 Retours gratuits sous 30 jours')}
                        </div>

                        <div className="text-gray-600 text-base">
                            {product.description}
                        </div>

                        <div className="border-t pt-6 text-sm text-gray-800 space-y-2">
                            <div>
                                <span className="font-semibold">{t('Matière')} :</span> {product.material || t('Bois massif')}
                            </div>
                            <div>
                                <span className="font-semibold">{t('Dimensions')} :</span> {product.dimensions || '100x50x75 cm'}
                            </div>
                            <div>
                                <span className="font-semibold">{t('Couleur')} :</span> {product.color || t('Naturel')}
                            </div>
                            <div>
                                <span className="font-semibold">{t('Référence')} :</span> {product.sku || 'SKU123456'}
                            </div>
                        </div>

                        <div className="flex items-center gap-10 mt-2">
                            <button
                                onClick={handleAddToCart}
                                className="bg-black text-white px-6 py-3 rounded hover:bg-blue-700 transition"
                            >
                                {t('Ajouter au panier')}
                            </button>

                            <WishlistButton productId={product.id} isInWishlist={isInWishlist} />
                        </div>
                    </div>
                </div>
            </div>

            <section className="mt-16">
                <ProductCarousel />
            </section>
        </AppLayout>
    );
}
