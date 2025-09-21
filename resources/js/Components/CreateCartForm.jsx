import React, { useState } from 'react';
import useCart from '@/hooks/useCart';

export default function CreateCartForm({ onCreated }) {
    const { createCart, selectCart } = useCart();
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!name.trim()) {
            setError("Veuillez entrer un nom");
            return;
        }

        setLoading(true);
        try {
            const cart = await createCart(name);
            selectCart(cart.id);
            setName('');
            if (onCreated) onCreated(cart);
        } catch (err) {
            setError("Erreur lors de la création");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-2">
            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nom du panier"
                className="w-full border px-3 py-2 rounded"
                disabled={loading}
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
                disabled={loading}
            >
                {loading ? 'Création...' : 'Créer un panier'}
            </button>
        </form>
    );
}
