import React, { useState } from 'react';
import useCart from '@/hooks/useCart';
import { Dialog } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';

export default function CartSelectorModal({ onClose, onSelect }) {
    const { carts, selectCart, createCart } = useCart();
    const [newCartName, setNewCartName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSelect = (id) => {
        selectCart(id);
        onSelect(id); // exécute l’action parent (ex: ajouter un produit)
    };

    const handleCreate = async () => {
        if (!newCartName.trim()) {
            setError("Nom requis");
            return;
        }

        setLoading(true);
        setError('');

        try {
            const newCart = await createCart(newCartName);
            onSelect(newCart.id);
        } catch (err) {
            setError("Erreur création panier");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={true} onClose={onClose} className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
            <Dialog.Panel className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 relative z-50">
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-400 hover:text-gray-600">
                    <XMarkIcon className="h-5 w-5" />
                </button>
                <Dialog.Title className="text-lg font-bold mb-4">🛒 Sélectionner un panier</Dialog.Title>

                <div className="space-y-2 mb-6">
                    {carts.map((cart) => (
                        <button
                            key={cart.id}
                            onClick={() => handleSelect(cart.id)}
                            className="w-full text-left border rounded px-4 py-2 hover:bg-gray-50"
                        >
                            {cart.name}
                        </button>
                    ))}
                </div>

                <div className="mt-4 border-t pt-4">
                    <label htmlFor="newCart" className="block text-sm font-medium text-gray-700 mb-1">
                        Ou créer un nouveau panier :
                    </label>
                    <input
                        id="newCart"
                        type="text"
                        className="w-full border rounded px-3 py-2"
                        value={newCartName}
                        onChange={(e) => setNewCartName(e.target.value)}
                        placeholder="Ex: Liste Noël"
                    />
                    {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
                    <button
                        onClick={handleCreate}
                        disabled={loading}
                        className="mt-3 bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700"
                    >
                        {loading ? 'Création...' : 'Créer et utiliser'}
                    </button>
                </div>
            </Dialog.Panel>
        </Dialog>
    );
}
