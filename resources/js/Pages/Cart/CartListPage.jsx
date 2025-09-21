import { useCart } from '@/Contexts/CartContext';
import { PlusCircle } from 'lucide-react';
import { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import { Link } from '@inertiajs/react';


export default function CartListPage() {
    const { carts, loading, createCart } = useCart();
    const [creating, setCreating] = useState(false);

    const handleCreateCart = async () => {
        const name = prompt("Nom du nouveau panier :", "Mon panier");
        if (!name?.trim()) return;

        setCreating(true);
        const newCart = await createCart(name.trim());
        setCreating(false);

        if (newCart?.id) {
            window.location.href = `/carts/${newCart.id}`;
        }
    };

    return (
        <AppLayout>
            <Head title="Mes paniers" />

            <div className="max-w-4xl mx-auto mt-10 px-4">
                <div className="flex items-center justify-between mb-6">
                    <h1 className="text-3xl font-bold">🛒 Mes paniers</h1>
                    <button
                        onClick={handleCreateCart}
                        disabled={creating}
                        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
                    >
                        <PlusCircle className="w-4 h-4" />
                        {creating ? "Création..." : "Nouveau panier"}
                    </button>
                </div>

                {loading ? (
                    <div className="text-center text-gray-500 animate-pulse">Chargement de vos paniers...</div>
                ) : carts.length === 0 ? (
                    <div className="text-center text-gray-500 mt-10">
                        <p className="mb-2">Vous n’avez encore aucun panier.</p>
                        <button
                            onClick={handleCreateCart}
                            className="inline-flex items-center gap-2 text-blue-600 hover:underline text-sm"
                        >
                            <PlusCircle className="w-4 h-4" />
                            Créer mon premier panier
                        </button>
                    </div>
                ) : (
                    <ul className="space-y-4">
                        {carts.map(cart => (
                            <li
                                key={cart.id}
                                className="flex items-center justify-between border rounded-lg p-4 shadow-sm hover:shadow transition"
                            >
                                <div>
                                    <h3 className="text-lg font-semibold">{cart.name}</h3>
                                    <p className="text-sm text-gray-500">
                                        {cart.items?.length || 0} article{cart.items?.length > 1 ? 's' : ''}
                                    </p>
                                </div>
                                <Link href={route('carts.show', cart.id)} className="text-sm text-blue-600 hover:underline">
                                    Voir le contenu →
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </AppLayout>
    );
}
