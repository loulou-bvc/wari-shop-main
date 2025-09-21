
import React from 'react'
import AppLayout from '@/Layouts/AppLayout'
import { Head, Link } from '@inertiajs/react'

export default function Index({ products }) {
    return (
        <AppLayout>
            <Head title="Promotions" />


            <div className="px-6 py-10 max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12">Nos Promotions 🔥</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
                    {products.map(product => (
                        <div key={product.id} className="bg-white rounded-lg shadow-md relative hover:shadow-lg transition overflow-hidden">

                            {/* ✅ Badge promo */}
                            {product.promo && product.discounted_price && (
                                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 font-bold rounded z-10">
                                    {`-${Math.round(100 - (product.discounted_price / product.price * 100))}%`}
                                </div>
                            )}

                            <Link href={route('products.show', product.id)} className="block group">
                                <img
                                    src={product.image_url}
                                    alt={product.name}
                                    className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="p-4">
                                    <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                                        {product.name}
                                    </h2>

                                    {/* ✅ Prix promo */}
                                    {product.promo && product.discounted_price ? (
                                        <div>
                                            <p className="text-sm text-gray-400 line-through">{product.price} €</p>
                                            <p className="text-green-600 font-bold">{product.discounted_price} €</p>
                                        </div>
                                    ) : (
                                        <p className="text-green-600 font-bold">{product.price} €</p>
                                    )}
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </AppLayout>
    )
}
