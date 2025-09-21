import React, { useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, router, Link } from '@inertiajs/react';
import { toast } from 'react-hot-toast';
import { useWishlist } from '@/Contexts/WishlistContext';

export default function WishlistIndexPage() {
    const { wishlists, fetchWishlists } = useWishlist();
    const [editingId, setEditingId] = useState(null);
    const [newName, setNewName] = useState('');
    const [creating, setCreating] = useState(false);
    const [createName, setCreateName] = useState('');

    if (!Array.isArray(wishlists)) {
        return (
            <AppLayout>
                <Head title="Mes listes de souhaits" />
                <div className="max-w-4xl mx-auto px-6 py-10">
                    <p className="text-gray-500">Chargement des listes de souhaits...</p>
                </div>
            </AppLayout>
        );
    }

    const handleDelete = (id) => {
        if (!confirm("Confirmer la suppression de cette wishlist ?")) return;
        router.delete(`/api/wishlists/${id}`, {
            onSuccess: () => {
                toast.success('Wishlist supprimée');
                fetchWishlists();
            },
            onError: () => toast.error('Erreur lors de la suppression'),
        });
    };

    const handleRename = (id) => {
        router.put(`/api/wishlists/${id}`, { name: newName }, {
            onSuccess: () => {
                toast.success('Nom mis à jour');
                setEditingId(null);
                setNewName('');
                fetchWishlists();
            },
            onError: () => toast.error("Erreur lors du renommage"),
        });
    };

    const handleCreate = () => {
        if (!createName.trim()) {
            toast.error("Le nom est requis");
            return;
        }

        router.post('/api/wishlists', { name: createName }, {
            onSuccess: () => {
                toast.success('Nouvelle wishlist créée');
                setCreateName('');
                setCreating(false);
                fetchWishlists();
            },
            onError: () => toast.error("Erreur lors de la création"),
        });
    };

    return (
        <AppLayout>
            <Head title="Mes listes de souhaits" />
            <div className="max-w-4xl mx-auto px-6 py-10">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Mes listes de souhaits 💖</h1>
                    <button
                        onClick={() => setCreating(true)}
                        className="bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        + Nouvelle liste
                    </button>
                </div>

                {creating && (
                    <div className="mb-6 flex gap-2 items-center">
                        <input
                            type="text"
                            value={createName}
                            onChange={(e) => setCreateName(e.target.value)}
                            placeholder="Nom de la nouvelle wishlist"
                            className="border px-3 py-2 rounded w-full"
                        />
                        <button
                            className="bg-green-600 text-white px-3 py-2 rounded text-sm"
                            onClick={handleCreate}
                        >
                            Créer
                        </button>
                        <button
                            className="text-sm text-gray-500"
                            onClick={() => {
                                setCreating(false);
                                setCreateName('');
                            }}
                        >
                            Annuler
                        </button>
                    </div>
                )}

                {wishlists.length === 0 ? (
                    <p className="text-gray-600">Vous n'avez encore aucune wishlist.</p>
                ) : (
                    <ul className="space-y-4">
                        {wishlists.map(wishlist => (
                            <li key={wishlist.id} className="bg-white border rounded p-4 shadow flex justify-between items-center">
                                <div className="flex-1">
                                    {editingId === wishlist.id ? (
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={newName}
                                                onChange={(e) => setNewName(e.target.value)}
                                                className="border rounded px-2 py-1"
                                            />
                                            <button
                                                className="text-sm text-green-600"
                                                onClick={() => handleRename(wishlist.id)}
                                            >
                                                Enregistrer
                                            </button>
                                            <button
                                                className="text-sm text-gray-500"
                                                onClick={() => {
                                                    setEditingId(null);
                                                    setNewName('');
                                                }}
                                            >
                                                Annuler
                                            </button>
                                        </div>
                                    ) : (
                                        <div>
                                            <Link
                                                href={`/wishlists/${wishlist.id}`}
                                                className="text-lg font-semibold text-blue-600 hover:underline"
                                            >
                                                {wishlist.name}
                                            </Link>
                                            <p className="text-sm text-gray-500">{wishlist.items.length} article(s)</p>
                                        </div>
                                    )}
                                </div>
                                <div className="flex gap-3 ml-4">
                                    <button
                                        className="text-sm text-gray-500 hover:underline"
                                        onClick={() => {
                                            setEditingId(wishlist.id);
                                            setNewName(wishlist.name);
                                        }}
                                    >
                                        Renommer
                                    </button>
                                    <button
                                        className="text-sm text-red-600 hover:underline"
                                        onClick={() => handleDelete(wishlist.id)}
                                    >
                                        Supprimer
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </AppLayout>
    );
}
