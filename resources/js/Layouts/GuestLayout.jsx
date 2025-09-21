import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link } from '@inertiajs/react';
import React from "react";
import AppLayout from "@/Layouts/AppLayout.jsx";

export default function GuestLayout({ children }) {
    return (
        <AppLayout>
        <div className="flex min-h-screen flex-col items-center bg-gray-100 pt-6 sm:justify-center sm:pt-0">
            <div>
                <Link href="/">
                    <img src="/images/logo.png" alt="Logo Wari" className="h-16 w-auto" />
                </Link>
            </div>

            <div className="mt-6 w-full overflow-hidden bg-white px-6 py-4 shadow-md sm:max-w-md sm:rounded-lg">
                {children}
            </div>
        </div>
        </AppLayout>
    );
}
