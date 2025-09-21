import React, { useEffect, useState, useRef } from 'react';
import { Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';

export default function Bestsellers() {
    const { t } = useTranslation();
    const [products, setProducts] = useState([]);
    const sliderRef = useRef(null);
    const autoSlideInterval = useRef(null);

    const ITEMS_PER_SLIDE = 5;
    const AUTO_SLIDE_DELAY = 5000; // 5 secondes

    useEffect(() => {
        fetch('/api/home-products')
            .then(res => res.json())
            .then(data => {
                const list = Array.isArray(data.products) ? data.products : [];
                setProducts(list); // ✅ plus de duplication
            })
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        startAutoSlide();
        return () => stopAutoSlide();
    }, [products]);

    const startAutoSlide = () => {
        stopAutoSlide();
        autoSlideInterval.current = setInterval(() => {
            if (sliderRef.current) {
                sliderRef.current.scrollBy({
                    left: sliderRef.current.offsetWidth / ITEMS_PER_SLIDE,
                    behavior: 'smooth',
                });

                // Loop back if at the end
                if (
                    sliderRef.current.scrollLeft + sliderRef.current.offsetWidth >=
                    sliderRef.current.scrollWidth
                ) {
                    sliderRef.current.scrollTo({ left: 0, behavior: 'auto' });
                }
            }
        }, AUTO_SLIDE_DELAY);
    };

    const stopAutoSlide = () => {
        if (autoSlideInterval.current) {
            clearInterval(autoSlideInterval.current);
        }
    };

    const nextSlide = () => {
        stopAutoSlide();
        if (sliderRef.current) {
            sliderRef.current.scrollBy({
                left: sliderRef.current.offsetWidth / ITEMS_PER_SLIDE,
                behavior: 'smooth',
            });
        }
        startAutoSlide();
    };

    const prevSlide = () => {
        stopAutoSlide();
        if (sliderRef.current) {
            sliderRef.current.scrollBy({
                left: -sliderRef.current.offsetWidth / ITEMS_PER_SLIDE,
                behavior: 'smooth',
            });
        }
        startAutoSlide();
    };

    return (
        <section className="px-6 py-14 bg-[#f9f9f9]">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-gray-800">
                    {t('Découvrez les produits du moment !')}
                </h2>
                <Link
                    href="/products"
                    className="text-gray-600 hover:text-gray-900 font-medium flex items-center"
                >
                    {t('Voir tout')} →
                </Link>
            </div>

            {products.length ? (
                <div
                    className="relative group"
                    onMouseEnter={stopAutoSlide}
                    onMouseLeave={startAutoSlide}
                >
                    {/* Previous Button */}
                    <button
                        onClick={prevSlide}
                        className="absolute -left-6 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-300 text-gray-800 rounded-full w-12 h-12 flex items-center justify-center shadow-lg opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition duration-300 ease-in-out"
                    >
                        ◀
                    </button>

                    {/* Carousel */}
                    <div
                        ref={sliderRef}
                        className="flex gap-5 overflow-x-auto scroll-smooth scrollbar-hide"
                    >
                        {products.map((product, idx) => (
                            <Link
                                key={`${product.id}-${idx}`}
                                href={`/products/${product.id}`}
                                className="flex-shrink-0 w-[20%] bg-white rounded-2xl border border-gray-200 shadow hover:shadow-md transition-transform duration-500 hover:-translate-y-1"
                            >
                                <div className="w-full h-52 overflow-hidden rounded-t-2xl">
                                    <img
                                        src={product.image_url || 'https://via.placeholder.com/220x160?text=Image'}
                                        alt={product.name}
                                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-4">
                                    <h3 className="text-base font-semibold text-gray-900 truncate">
                                        {product.name}
                                    </h3>
                                    <p className="text-sm text-gray-600 mt-1">
                                        {parseFloat(product.price).toFixed(2)} €
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Next Button */}
                    <button
                        onClick={nextSlide}
                        className="absolute -right-6 top-1/2 -translate-y-1/2 z-10 bg-white border border-gray-300 text-gray-800 rounded-full w-12 h-12 flex items-center justify-center shadow-lg opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition duration-300 ease-in-out"
                    >
                        ▶
                    </button>
                </div>
            ) : (
                <p className="text-center text-gray-500">Chargement des produits...</p>
            )}
        </section>
    );
}
