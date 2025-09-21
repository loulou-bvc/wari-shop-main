import React, { useEffect, useState } from 'react';
import { Link } from '@inertiajs/react';

export default function ProductCarousel() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        fetch('/api/home-products')
            .then(res => {
                if (!res.ok) throw new Error('Erreur API');
                return res.json();
            })
            .then(data => setProducts(data.products)) // ✅ bien accéder à .products
            .catch(error => console.error(error));
    }, []);

    return (
        <section className="px-4 py-10">
            <h2 className="text-3xl font-bold text-center mb-8">Découvrez aussi</h2>

            {Array.isArray(products) && products.length > 0 ? (
                <div className="flex overflow-x-auto space-x-6 scrollbar-hide pb-2">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/products/${product.id}`}
                            className="min-w-[220px] flex-shrink-0 border rounded p-4 shadow hover:shadow-md transition bg-white"
                        >
                            <img
                                src={product.image_url || 'https://via.placeholder.com/220x160?text=Image'}
                                alt={product.name}
                                className="mb-2 w-full h-40 object-cover rounded"
                            />
                            <h3 className="text-md font-semibold">{product.name}</h3>
                            <p className="text-sm text-gray-600">{parseFloat(product.price).toFixed(2)} €</p>
                        </Link>
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500">
                    {Array.isArray(products) ? "Aucun produit disponible" : "Erreur dans les données des produits"}
                </p>
            )}
        </section>
    );
}
