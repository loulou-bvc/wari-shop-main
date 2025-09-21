import { Facebook, Instagram, Twitter, Mail } from 'lucide-react'
import { Link, useForm } from '@inertiajs/react'
import React from 'react'
import { useTranslation } from 'react-i18next'
import { toast } from 'react-hot-toast'


export default function Footer() {
    const { t } = useTranslation()

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        rgpd: false,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('newsletter.store'), {
            onSuccess: () => {
                reset();
                toast.success(t("Merci pour votre inscription !"));
            },
            onError: () => {
                if (errors.email) {
                    toast.error(t(errors.email));
                }
                if (errors.rgpd) {
                    toast.error(t(errors.rgpd));
                }
            }
        });
    };

    return (
        <footer className="bg-gray-100 border-t mt-12 text-gray-700">
            <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-8">

                {/* À propos */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">{t('À propos')}</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/about">{t('Notre histoire')}</Link></li>
                        <li><Link href="/faq">{t('FAQ')}</Link></li>
                        <li><Link href="/cgv">{t('Conditions générales')}</Link></li>
                        <li><Link href="/contact">{t('Contact')}</Link></li>
                    </ul>
                </div>

                {/* Produits */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">{t('Nos produits')}</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/bestsellers">{t('Meilleures ventes')}</Link></li>
                        <li><Link href="/new">{t('Nouveautés')}</Link></li>
                        <li><Link href="/categories">{t('Catégories')}</Link></li>
                        <li><Link href="/wishlist">{t('Ma wishlist')}</Link></li>
                    </ul>
                </div>

                {/* Newsletter */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">{t('Newsletter')}</h3>

                    <form onSubmit={submit} className="space-y-2">
                        <div className="flex flex-col gap-2">
                            <input
                                type="email"
                                id="UserEmail"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                placeholder={t('Votre email')}
                                className="w-full border rounded px-4 py-2 text-sm focus:ring-blue-500 focus:border-blue-500"
                            />

                            <div className="flex items-start gap-2">
                                <input
                                    type="checkbox"
                                    id="rgpd"
                                    checked={data.rgpd}
                                    onChange={(e) => setData('rgpd', e.target.checked)}
                                    className="mt-1"
                                />
                                <label htmlFor="rgpd" className="text-xs text-gray-600">
                                    {t("J'accepte de recevoir des emails de Wari Shop.")}
                                </label>
                            </div>

                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-teal-500 hover:bg-teal-600 w-full text-white font-bold py-2 rounded text-sm transition"
                            >
                                {t("S’inscrire")}
                            </button>
                        </div>

                    </form>
                </div>

                {/* Réseaux sociaux */}
                <div>
                    <h3 className="font-semibold text-lg mb-4">{t('Suivez-nous')}</h3>
                    <div className="flex gap-4">
                        <a href="#" aria-label="Facebook"><Facebook className="w-5 h-5" /></a>
                        <a href="#" aria-label="Instagram"><Instagram className="w-5 h-5" /></a>
                        <a href="#" aria-label="Twitter"><Twitter className="w-5 h-5" /></a>
                        <a href="mailto:contact@wari-shop.com" aria-label="Email"><Mail className="w-5 h-5" /></a>
                    </div>
                </div>

            </div>

            {/* Copyright */}
            <div className="bg-gray-200 text-center text-sm py-4">
                © {new Date().getFullYear()} Wari Shop - {t('Tous droits réservés.')}
            </div>
        </footer>
    )
}
