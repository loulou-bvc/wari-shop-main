import React from 'react';
import { useToast } from '@/Contexts/ToastContext';

export default function Toast() {
    const { message } = useToast();

    if (!message) return null;

    return (
        <div className="fixed top-4 right-4 z-50 pointer-events-none">
            <div className="bg-green-600 text-white px-4 py-2 rounded shadow-lg transition-all pointer-events-auto">
                {message}
            </div>
        </div>
    );
}

