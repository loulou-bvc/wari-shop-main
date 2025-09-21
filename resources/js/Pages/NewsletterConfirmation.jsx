import React from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import { useTranslation } from 'react-i18next';


export default function NewsletterConfirmation() {
    const { t } = useTranslation();

    return (
        <AppLayout>
            <Head title={t('Confirmation Newsletter')} />

            <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                    {t("Inscription confirmée !")}
                </h1>
                <p className="text-lg text-gray-600 max-w-xl">
                    {t("Merci de vous être inscrit à notre newsletter. 🎉")}<br />
                    {t("Vous recevrez bientôt toutes nos nouveautés, offres exclusives et conseils déco directement dans votre boîte mail.")}
                </p>
            </div>
        </AppLayout>
    );
}
