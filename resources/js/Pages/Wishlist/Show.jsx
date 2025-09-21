import React, { useEffect, useState, useContext } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, usePage } from '@inertiajs/react';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';
import axios from '@/lib/axios';
import { AuthContext } from '@/Contexts/AuthContext';
import CartSelectorModal from '@/Components/CartSelectorModal';

export default function WishlistShowPage() {
    const { wishlistId } = usePage().props;
    const { user } = useContext(AuthContext);
    const [wishlist, setWishlist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadingId, setLoadingId] = useState(null);
    const [showSelector, setShowSelector] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);

    useEffect(() => {
        if (!user) return;
        axios.get(`/api/wishlists/${wishlistId}`)
            .then(res => setWishlist(res.data.wishlist))
            .catch(() => toast.error("Erreur lors du chargement"))
            .finally(() => setLoading(false));
    }, [wishlistId, user]);

    const handleMoveToCart = (productId) => {
        setSelectedProduct(productId);
        setShowSelector(true);
    };

    const addToCart = async (cartId, productId) => {
        setLoadingId(productId);
        try {
            await axios.post(`/api/wishlists/${wishlistId}/move-to-cart/${productId}`, {
                cart_id: cartId
            });
            toast.success("Ajouté au panier 🛒");
            setWishlist(prev => ({
                ...prev,
                items: prev.items.filter(item => item.product_id !== productId)
            }));
        } catch {
            toast.error("Erreur lors de l'ajout au panier");
        } finally {
            setLoadingId(null);
        }
    };

    if (!user) return <div className="text-center mt-20">Connexion requise...</div>;
    if (loading) return <div className="text-center mt-20">Chargement...</div>;
    if (!wishlist) return <div className="text-center mt-20">Wishlist introuvable.</div>;

    return (
        <AppLayout>
            <Head title={wishlist.name} />
            <div className="max-w-7xl mx-auto px-6 py-10">
                <h2 className="text-3xl font-bold text-center mb-8">{wishlist.name} ❤</h2>

                {wishlist.items.length === 0 ? (
                    <p className="text-[20px] font-bold text-center mb-9">Cette wishlist est vide.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {wishlist.items.map(({ id, product }) => (
                            <div key={id} className="bg-white rounded-lg shadow-md relative hover:shadow-lg transition overflow-hidden">
                                {product?.promo && product?.discounted_price && (
                                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 font-bold rounded z-10">
                                        -{Math.round(100 - (product.discounted_price / product.price) * 100)}%
                                    </div>
                                )}

                                <a href={`/products/${product.id}`} className="block group">
                                    <img
                                        src={product.image_url || 'https://via.placeholder.com/300'}
                                        alt={product.name}
                                        className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="p-4">
                                        <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                            {product.name}
                                        </h2>
                                        {product?.promo && product?.discounted_price ? (
                                            <>
                                                <p className="text-sm text-gray-400 line-through">{product.price} €</p>
                                                <p className="text-green-600 font-bold">{product.discounted_price} €</p>
                                            </>
                                        ) : (
                                            <p className="text-green-600 font-bold">{product.price} €</p>
                                        )}
                                    </div>
                                </a>

                                <div className="p-4 pt-0">
                                    <button
                                        onClick={() => handleMoveToCart(product.id)}
                                        className="mt-2 inline-block text-sm text-white bg-black hover:bg-blue-900 px-4 py-2 rounded w-full"
                                        disabled={loadingId === product.id}
                                    >
                                        {loadingId === product.id ? <Loader2 className="animate-spin w-4 h-4 inline" /> : 'Déplacer vers le panier'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {showSelector && (
                <CartSelectorModal
                    onClose={() => setShowSelector(false)}
                    onSelect={async (cartId) => {
                        if (selectedProduct) {
                            await addToCart(cartId, selectedProduct);
                            setShowSelector(false);
                        }
                    }}
                />
            )}
        </AppLayout>
    );
}
