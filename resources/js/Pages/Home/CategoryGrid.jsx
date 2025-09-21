import React from 'react';
import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next'; // ✅

const categories = [
    { name: 'Salon', slug: 'salon', image: 'https://images.unsplash.com/photo-1632119580908-ae947d4c7691?q=80&w=2960&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Chambre', slug: 'chambre', image: 'https://images.unsplash.com/photo-1631049035113-4a68ecf80b1c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Décoration', slug: 'decoration', image: 'https://images.unsplash.com/photo-1560494667-2fd47f82c9db?q=80&w=3149&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { name: 'Extérieur', slug: 'exterieur', image: 'https://plus.unsplash.com/premium_photo-1667126447968-f02d4cb36114?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
];

export default function CategoryGrid() {
    const { t } = useTranslation(); // ✅

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8">{t('Nos Univers')}</h2> {/* ✅ */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {categories.map((cat) => (
                        <Link
                            href={`/categories/${cat.slug}`}
                            key={cat.slug}
                            className="bg-white shadow-md rounded overflow-hidden hover:scale-105 transition-transform duration-300"
                        >
                            <img
                                src={cat.image}
                                alt={t(cat.name)} // ✅
                                className="w-full h-40 object-cover"
                            />
                            <div className="p-4 text-center font-semibold">{t(cat.name)}</div> {/* ✅ */}
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
