// src/Components/WishlistSelectorModal.jsx
import React from 'react';

export default function WishlistSelectorModal({ wishlists, onSelect, onClose }) {
    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
                <h2 className="text-lg font-semibold mb-4">Choisissez une wishlist</h2>
                <ul className="space-y-2">
                    {wishlists.map(wishlist => (
                        <li key={wishlist.id}>
                            <button
                                className="w-full text-left bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded"
                                onClick={() => onSelect(wishlist.id)}
                            >
                                {wishlist.name} ({wishlist.items.length})
                            </button>
                        </li>
                    ))}
                </ul>
                <button
                    className="mt-4 text-sm text-red-500 hover:underline"
                    onClick={onClose}
                >
                    Annuler
                </button>
            </div>
        </div>
    );
}
