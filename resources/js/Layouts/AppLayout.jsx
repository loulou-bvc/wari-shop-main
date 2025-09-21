// resources/js/Layouts/AppLayout.jsx
import React, { Suspense } from 'react';
import { usePage } from '@inertiajs/react';
import Header from '@/Components/Header';
import Footer from '@/Components/Footer';
import Toast from '@/Components/Toast';
import { Toaster } from 'react-hot-toast';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/i18n';
import ChatWidget from '@/Components/Chatbot/ChatWidget.jsx'; // ✅ Chatbot

export default function AppLayout({ children }) {
    const { auth, flash } = usePage().props || {};

    return (
        <I18nextProvider i18n={i18n}>
            <div className="relative min-h-screen flex flex-col bg-white text-gray-900">
                {flash?.success && <Toast message={flash.success} />}
                <Header user={auth?.user} />

                <main className="flex-1">
                    <Suspense fallback={<div>Chargement...</div>}>
                        {children}
                    </Suspense>
                </main>

                <Toaster position="top-center" toastOptions={{ duration: 4000 }} />
                <Footer />

                {/* ✅ Chatbot visible sur toutes les pages */}
                <ChatWidget user={auth?.user} />
            </div>
        </I18nextProvider>
    );
}
