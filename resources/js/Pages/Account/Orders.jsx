import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Head, router } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';

export default function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/orders')
            .then((res) => {
                setOrders(res.data.orders.data);
            })
            .catch((err) => {
                console.error('Erreur chargement commandes :', err);
            })
            .finally(() => setLoading(false));
    }, []);

    const handleGoToDetail = (id) => {
        router.visit(`/orders/${id}`);
    };

    return (
        <AppLayout>
            <Head title="Mes commandes" />
            <div className="max-w-4xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold mb-6">📦 Mes commandes</h1>

                {loading ? (
                    <p className="text-gray-600">Chargement...</p>
                ) : orders.length === 0 ? (
                    <p className="text-gray-600">Vous n’avez passé aucune commande pour le moment.</p>
                ) : (
                    <div className="grid gap-6">
                        {orders.map((order) => (
                            <div
                                key={order.id}
                                className="border border-gray-200 rounded-md shadow-sm p-6 bg-white"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-sm text-gray-500">
                                            Commande n° <span className="font-semibold text-black">{order.reference}</span>
                                        </p>
                                        <p className="text-sm text-gray-500 capitalize">
                                            Statut : <span className="inline-block font-medium text-yellow-600">{order.status}</span>
                                        </p>
                                        <p className="text-sm text-gray-500">
                                            Passée le : {new Date(order.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-lg font-bold text-gray-800">
                                            {Number(order.total_price).toFixed(2)} €
                                        </p>
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <p className="text-sm font-semibold mb-1 text-gray-700">🧾 Articles :</p>
                                    <ul className="ml-4 list-disc text-sm text-gray-600 space-y-1">
                                        {order.items.map((item) => (
                                            <li key={item.id}>
                                                Produit #{item.product_id} — {item.quantity} × {Number(item.unit_price).toFixed(2)} €
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="text-right">
                                    <button
                                        onClick={() => handleGoToDetail(order.id)}
                                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                                    >
                                        Voir le détail
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
