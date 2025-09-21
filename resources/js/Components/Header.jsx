import React, { useContext, useState, useEffect } from 'react';
import { Facebook, Instagram, Twitter, Mail, ShoppingCart, User, Heart } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from '@inertiajs/react';
import SearchBar from '@/Components/SearchBar';
import LanguageSwitcher from '@/Components/LanguageSwitcher';

import { AuthContext } from '@/Contexts/AuthContext';
import { useCart } from '@/Contexts/CartContext';
import { useWishlist } from '@/Contexts/WishlistContext';

export default function Header() {
    const { t } = useTranslation();
    const { user } = useContext(AuthContext);
    const { selectedCart } = useCart();
    const { wishlistCount } = useWishlist();

    const [modalOpen, setModalOpen] = useState(false);

    const itemCount = selectedCart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

    const logout = (e) => {
        e.preventDefault();
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
    };

    useEffect(() => {
        if (modalOpen) {
            const timeout = setTimeout(() => setModalOpen(false), 3000);
            return () => clearTimeout(timeout);
        }
    }, [modalOpen]);

    return (
        <header className="bg-white shadow z-17">
            <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-10">
                {/* Logo */}
                <Link href="/">
                    <img src="/images/logo.png" alt="Logo Wari" className="h-14 w-auto" />
                </Link>

                <SearchBar />

                {/* Nav links */}
                <nav className="space-x-6 hidden md:flex">
                    <Link href="/products" className="text-gray-600 hover:text-black transition">
                        {t('Produits')}
                    </Link>
                    <Link href="/promos" className="text-gray-600 hover:text-black transition">
                        {t('Promos')}
                    </Link>
                </nav>

                {/* Icons */}
                <div className="flex items-center space-x-4">
                    <Link href="/wishlist" className="text-gray-600 hover:text-black">
                        <div className="relative">
                            <Heart className="w-6 h-6 text-red-500" />
                            {wishlistCount > 0 && (
                                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1.5 rounded-full">
                                    {wishlistCount}
                                </span>
                            )}
                        </div>
                    </Link>

                    <Link href="/carts" className="text-gray-600 hover:text-black relative">
                        <ShoppingCart className="w-5 h-5" />
                        {itemCount > 0 && (
                            <span className="absolute -top-1 -right-3 bg-red-400 text-white text-xs font-semibold px-1 py-0.5 rounded-full">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    <LanguageSwitcher className="text-gray-600 hover:text-black" />

                    {user ? (
                        <div className="relative group">
                            <button className="flex items-center gap-1 text-gray-600 hover:text-black focus:outline-none">
                                <User className="w-5 h-5" />
                            </button>
                            <div className="absolute right-0 mt-2 w-52 bg-white shadow-lg border rounded-md opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transform translate-y-2 transition-all z-50">
                                <Link href={route('profile.edit')} className="block px-4 py-2 text-sm hover:bg-gray-100">
                                    Mes informations
                                </Link>
                                <Link href={route('account.orders')} className="block px-4 py-2 text-sm hover:bg-gray-100">
                                    Mes commandes
                                </Link>
                                <Link href={route('account.addresses')} className="block px-4 py-2 text-sm hover:bg-gray-100">
                                    Mes adresses
                                </Link>
                                <Link href={route('account.returns')} className="block px-4 py-2 text-sm hover:bg-gray-100">
                                    Retours & remboursements
                                </Link>
                                <Link href={route('account.help')} className="block px-4 py-2 text-sm hover:bg-gray-100">
                                    Besoin d'aide ?
                                </Link>
                                <button
                                    onClick={logout}
                                    className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
                                >
                                    Déconnexion
                                </button>
                            </div>
                        </div>
                    ) : (
                        <Link
                            href="/login"
                            className="ml-2 flex cursor-pointer items-center gap-x-1 rounded-md border py-2 px-4 hover:bg-gray-100"
                        >
                            <span className="text-sm font-medium">{t('Connexion')}</span>
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
}
