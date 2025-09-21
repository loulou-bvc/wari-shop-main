import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, router } from '@inertiajs/react';
import useCart from '@/hooks/useCart';
import CreateCartForm from '@/Components/CreateCartForm';

export default function CartIndexPage() {
    const { carts } = useCart();

    const handleGoToCart = (id) => {
        router.visit(`/cart/${id}`);
    };

    return (
        <AppLayout>
            <Head title="Mes paniers" />

            <div className="max-w-4xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold mb-6">🛒 Mes paniers</h1>

                {carts.length === 0 ? (
                    <p className="text-gray-600 mb-6">Vous n’avez encore aucun panier.</p>
                ) : (
                    <div className="grid gap-4 mb-8">
                        {carts.map((cart) => (
                            <div key={cart.id} className="border rounded p-4 flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-lg">{cart.name}</p>
                                    <p className="text-sm text-gray-500">
                                        {cart.items?.length || 0} article{cart.items?.length > 1 ? 's' : ''}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleGoToCart(cart.id)}
                                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                                >
                                    Accéder
                                </button>
                            </div>
                        ))}
                    </div>
                )}

                <h2 className="text-xl font-semibold mb-2">Créer un nouveau panier</h2>
                <CreateCartForm onCreated={(cart) => router.visit(`/cart/${cart.id}`)} />
            </div>
        </AppLayout>
    );
}
