import React from 'react';
import { Link } from '@inertiajs/react';

export default function AddToCartModal({ show, onClose }) {
    if (!show) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="bg-white w-full max-w-md rounded-lg shadow-lg p-6 relative">
                {/* ❌ Bouton fermeture */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-600 hover:text-gray-900 text-2xl"
                >
                    ×
                </button>

                <h2 className="text-xl font-bold text-center text-green-700">
                    ✅ Produit ajouté au panier
                </h2>

                <div className="mt-6 flex justify-between gap-4">
                    <Link
                        href={route('products.index')}
                        className="flex-1 bg-gray-200 hover:bg-gray-300 text-center py-2 rounded"
                    >
                        Continuer mes achats
                    </Link>

                    <Link
                        href={route('cart.index')}
                        className="flex-1 bg-blue-600 text-white hover:bg-blue-700 text-center py-2 rounded"
                    >
                        Aller au panier
                    </Link>
                </div>
            </div>
        </div>
    );
}
