import React, { useEffect, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import axios from '@/lib/axios';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';

export default function PromosPage() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get('/api/products/promos')
            .then(res => {
                console.log(res.data); // 🔍 debug temporaire
                setProducts(res.data);
            })
            .catch(() => toast.error("Erreur lors du chargement des promotions"))
            .finally(() => setLoading(false)); // 🔧 ici on arrête le loading
    }, []);



    return (
        <AppLayout>
            <Head title="Promotions" />
            <div className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold mb-8">🔥 Promotions en cours</h1>

                {loading ? (
                    <div className="text-center py-10">
                        <Loader2 className="w-6 h-6 animate-spin inline" />
                        <p>Chargement des promotions...</p>
                    </div>
                ) : products.length === 0 ? (
                    <p className="text-gray-600">Aucun produit en promotion actuellement.</p>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map(product => (
                            <a
                                key={product.id}
                                href={`/products/${product.id}`}
                                className="block group bg-white rounded shadow hover:shadow-lg transition overflow-hidden"
                            >
                                <div className="relative">
                                    {product.promo && product.discounted_price && (
                                        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                                            -{Math.round(100 - (product.discounted_price / product.price) * 100)}%
                                        </span>
                                    )}
                                    <img
                                        src={product.image_url || 'https://via.placeholder.com/300'}
                                        alt={product.name}
                                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform"
                                    />
                                </div>
                                <div className="p-4">
                                    <h2 className="text-lg font-semibold group-hover:text-blue-600">
                                        {product.name}
                                    </h2>
                                    {product.discounted_price ? (
                                        <div>
                                            <p className="text-sm text-gray-400 line-through">{product.price} €</p>
                                            <p className="text-green-600 font-bold">{product.discounted_price} €</p>
                                        </div>
                                    ) : (
                                        <p className="text-gray-700 font-medium">{product.price} €</p>
                                    )}
                                </div>
                            </a>
                        ))}
                    </div>
                )}
            </div>
        </AppLayout>
    );
}
