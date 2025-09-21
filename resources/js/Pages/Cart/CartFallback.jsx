import React, { useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import useCart from '@/hooks/useCart';
import CreateCartForm from '@/Components/CreateCartForm';

export default function CartFallback() {
    const { selectedCart, carts, createCart, selectCart, loading } = useCart();

    useEffect(() => {
        // Si un seul panier existe et rien n'est sélectionné, on le sélectionne automatiquement
        if (!selectedCart && carts.length === 1) {
            selectCart(carts[0].id);
        }
    }, [carts, selectedCart]);

    const handleCreateDefaultCart = async () => {
        await createCart('Mon panier');
    };

    return (
        <AppLayout>
            <Head title="Votre panier" />
            <div className="max-w-4xl mx-auto p-6">
                <h1 className="text-3xl font-bold mb-6">Votre panier</h1>

                {loading ? (
                    <p className="text-gray-600">Chargement...</p>
                ) : selectedCart ? (
                    <p className="text-gray-600">Ce panier est vide.</p>
                ) : carts.length === 0 ? (
                    <>
                        <p className="text-gray-600 mb-4">Vous n'avez encore créé aucun panier.</p>
                        <button
                            onClick={handleCreateDefaultCart}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                        >
                            Créer un panier
                        </button>
                    </>
                ) : (
                    <>
                        <p className="text-gray-600 mb-4">Veuillez sélectionner un panier :</p>
                        <ul className="space-y-2 mb-6">
                            {carts.map((cart) => (
                                <li key={cart.id}>
                                    <button
                                        onClick={() => selectCart(cart.id)}
                                        className="block w-full text-left border px-4 py-2 rounded hover:bg-gray-100"
                                    >
                                        {cart.name}
                                    </button>
                                </li>
                            ))}
                        </ul>
                        <CreateCartForm />
                    </>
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
