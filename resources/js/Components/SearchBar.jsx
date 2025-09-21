import { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import axios from 'axios';
import { Search, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';

export default function SearchBar() {
    const { t } = useTranslation();
    const [query, setQuery] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [results, setResults] = useState({ suggestions: [], products: [], categories: [] });
    const wrapperRef = useRef();

    useEffect(() => {
        if (query.length < 2) return setResults({ suggestions: [], products: [], categories: [] });

        const timeout = setTimeout(() => {
            axios.get(route('search.api'), { params: { q: query } }).then(res => {
                setResults({
                    ...res.data,
                    products: res.data.products?.data || []
                });
                setIsOpen(true);
            });
        }, 300);

        return () => clearTimeout(timeout);
    }, [query]);

    useEffect(() => {
        const handler = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);

    useEffect(() => {
        const esc = (e) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        document.addEventListener('keydown', esc);
        return () => document.removeEventListener('keydown', esc);
    }, []);

    return (
        <div className="relative w-full max-w-xl mx-auto" ref={wrapperRef}>
            <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={t('Rechercher un produit')}
                    className="w-full pl-12 pr-10 py-3 rounded-full border border-gray-300 focus:ring-0 focus:border-black focus:outline-none shadow-sm text-sm bg-white placeholder-gray-400"
                    onFocus={() => query.length > 1 && setIsOpen(true)}
                />
                {query && (
                    <X
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer w-5 h-5"
                        onClick={() => {
                            setQuery('');
                            setIsOpen(false);
                        }}
                    />
                )}
            </div>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        key="results"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute z-50 left-0 right-0 bg-white mt-2 border rounded shadow-lg max-h-[70vh] overflow-y-auto p-4"
                    >
                        {results.products.length > 0 || results.categories.length > 0 ? (
                            <>
                                {/* Résultats Produits */}
                                {results.products.length > 0 && (
                                    <section className="mb-6">
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">{t('Produits')}</h3>
                                        <ul className="space-y-2">
                                            {results.products.map(product => (
                                                <li key={product.id}>
                                                    <Link
                                                        href={`/products/${product.id}`}
                                                        className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        <img src={product.image_url} className="w-12 h-12 object-cover rounded" />
                                                        <div>
                                                            <p className="text-sm font-medium">{t(product.name, { defaultValue: product.name })}</p>
                                                            {product.promo && product.discounted_price ? (
                                                                <p className="text-xs text-green-600 font-bold">{product.discounted_price} € <span className="line-through text-gray-400 ml-1">{product.price} €</span></p>
                                                            ) : (
                                                                <p className="text-xs text-gray-600">{product.price} €</p>
                                                            )}
                                                        </div>
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}

                                {/* Résultats Catégories */}
                                {results.categories.length > 0 && (
                                    <section>
                                        <h3 className="text-xs font-semibold text-gray-500 uppercase mb-2">{t('Catégories')}</h3>
                                        <ul className="space-y-2">
                                            {results.categories.map((category, i) => (
                                                <li key={i}>
                                                    <Link
                                                        href={`/categories/${category.slug}`}
                                                        className="text-sm text-blue-600 hover:underline"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {category.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </section>
                                )}
                            </>
                        ) : (
                            <div className="text-center text-gray-500 py-8">
                                {t('Aucun résultat trouvé')}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
