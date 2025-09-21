import React from 'react';
import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next'; // ✅

const discoveries = [
    {
        id: 1,
        title: 'Univers Bohème',
        image: 'https://images.unsplash.com/photo-1608755035200-14b0832dff20?q=80&w=2941&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        link: '/categories/boheme',
    },
    {
        id: 2,
        title: 'Ambiance Scandinave',
        image: 'https://images.unsplash.com/photo-1560687123-268c79127e7d?q=80&w=2976&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        link: '/categories/scandinave',
    },
    {
        id: 3,
        title: 'Inspiration Industrielle',
        image: 'https://images.unsplash.com/photo-1677933421705-b037e6f2a184?q=80&w=3087&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        link: '/categories/industriel',
    },
    {
        id: 4,
        title: 'Maison d’été',
        image: 'https://plus.unsplash.com/premium_photo-1663050928828-40298f9557cf?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        link: '/categories/ete',
    },
];

export default function Discovery() {
    const { t } = useTranslation(); // ✅

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center mb-8">{t('Explorez nos univers')}</h2> {/* ✅ */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                    {discoveries.map((item) => (
                        <Link
                            key={item.id}
                            href={item.link}
                            className="group relative block overflow-hidden rounded shadow-md hover:shadow-lg transition"
                        >
                            <img
                                src={item.image}
                                alt={t(item.title)} // ✅
                                className="w-full h-48 object-cover transition-transform group-hover:scale-105"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-center py-2">
                                <span className="font-semibold">{t(item.title)}</span> {/* ✅ */}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
