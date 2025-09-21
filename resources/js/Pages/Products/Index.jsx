import React, { useState, useEffect } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, Link } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';
import FilterDrawer from '@/Components/FilterDrawer';
import Pagination from '@mui/material/Pagination';
import Stack from '@mui/material/Stack';
import axios from 'axios';

export default function Index() {
    const { t } = useTranslation();
    const [products, setProducts] = useState([]);
    const [meta, setMeta] = useState({ current_page: 1, last_page: 1 }); // Safe default
    const [page, setPage] = useState(1);
    const [sortOption, setSortOption] = useState('');
    const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);
    const [filters, setFilters] = useState({
        promoOnly: false,
        priceMin: '',
        priceMax: '',
    });

    const fetchProducts = async () => {
        try {
            const params = {
                page,
                ...(sortOption && { sort: sortOption }),
                ...(filters.promoOnly && { promo: 1 }),
                ...(filters.priceMin && { price_min: filters.priceMin }),
                ...(filters.priceMax && { price_max: filters.priceMax }),
            };

            const response = await axios.get('/api/products', { params });
            const data = response.data;

            setProducts(data.data || []);
            setMeta({
                current_page: data.current_page || 1,
                last_page: data.last_page || 1,
            });
        } catch (error) {
            console.error("Erreur lors de la récupération des produits :", error);
            setProducts([]);
            setMeta({ current_page: 1, last_page: 1 });
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [page, sortOption, filters.promoOnly, filters.priceMin, filters.priceMax]);

    const applyFilters = (newFilters) => {
        setFilters(newFilters);
        setPage(1);
    };

    const resetFilters = () => {
        setFilters({ promoOnly: false, priceMin: '', priceMax: '' });
        setPage(1);
    };

    return (
        <AppLayout>
            <Head title={t('Nos Produits')} />
            <div className="px-6 py-10 max-w-7xl mx-auto">
                <h2 className="text-4xl font-bold text-center mb-10">
                    {t('Nos Produits')}
                </h2>

                {/* Filtres et tri */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b pb-6 mb-10">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setFilterDrawerOpen(true)}
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded text-sm font-medium"
                        >
                            {t('Filtrer')}
                        </button>
                        <FilterDrawer open={filterDrawerOpen} onClose={() => setFilterDrawerOpen(false)} filters={filters} onApply={applyFilters} />
                        {(filters.promoOnly || filters.priceMin || filters.priceMax) && (
                            <button onClick={resetFilters} className="text-sm text-blue-600 hover:underline">
                                {t('Réinitialiser les filtres')}
                            </button>
                        )}
                    </div>

                    <div className="text-sm text-gray-500">{products.length} {t('Produits affichés')}</div>

                    <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value)}
                        className="border rounded p-2 text-sm"
                    >
                        <option value="">{t('Trier par')}</option>
                        <option value="price_asc">{t('Prix croissant')}</option>
                        <option value="price_desc">{t('Prix décroissant')}</option>
                    </select>
                </div>

                {/* Grille produits */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {products.map(product => (
                            <div key={product.id} className="bg-white border rounded-xl shadow hover:shadow-lg transition overflow-hidden relative">
                                {product.promo && product.discounted_price && (
                                    <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 font-bold rounded z-10">
                                        {`-${Math.round(100 - (product.discounted_price / product.price) * 100)}%`}
                                    </div>
                                )}
                                <Link href={`/products/${product.id}`} className="block group">
                                    <img
                                        src={product.image_url}
                                        alt={product.name}
                                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="p-4 space-y-1">
                                        <h2 className="text-base font-semibold text-gray-900 group-hover:text-blue-600">
                                            {t(product.name, { defaultValue: product.name })}
                                        </h2>
                                        {product.promo && product.discounted_price ? (
                                            <>
                                                <p className="text-sm text-gray-400 line-through">{product.price} €</p>
                                                <p className="text-green-600 font-bold">{product.discounted_price} €</p>
                                            </>
                                        ) : (
                                            <p className="text-green-600 font-bold">{product.price} €</p>
                                        )}
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-center text-xl font-medium text-gray-400 mt-16">{t('Aucun produit trouvé')}</p>
                )}

                {/* Pagination */}
                <div className="flex justify-center mt-14">
                    <Stack spacing={2}>
                        <Pagination
                            count={meta.last_page}
                            page={page}
                            onChange={(e, value) => setPage(value)}
                            color="primary"
                            shape="rounded"
                            variant="outlined"
                            showFirstButton
                            showLastButton
                        />
                    </Stack>
                </div>
            </div>
        </AppLayout>
    );
}
