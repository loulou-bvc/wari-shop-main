import React, { useEffect, useState, useRef } from 'react';
import { usePage, Link } from '@inertiajs/react';
import axios from 'axios';

export default function ConfirmationPage() {
    const { paymentId } = usePage().props;
    const [payment, setPayment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [animated, setAnimated] = useState(false);
    const audioRef = useRef(null);

    const fetchStatus = async () => {
        try {
            const res = await axios.get(`/api/payment/${paymentId}/status`);

            // Si transition vers "paid", joue le son + animation une seule fois
            if (res.data.status === 'paid' && payment?.status !== 'paid') {
                setAnimated(true);
                audioRef.current?.play();
            }

            setPayment(res.data);
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStatus();

        const interval = setInterval(() => {
            if (!payment || payment.status !== 'paid') {
                fetchStatus();
            } else {
                clearInterval(interval);
            }
        }, 5000);

        return () => clearInterval(interval);
    }, [payment]);

    if (loading) return <div className="p-8 text-center">⏳ Chargement...</div>;
    if (error || !payment) return <div className="p-8 text-center text-red-600">❌ Paiement introuvable</div>;

    return (
        <div className="max-w-2xl mx-auto py-12 px-4 text-center">
            <audio ref={audioRef} src="/sounds/success.mp3" preload="auto" />
            <h1
                className={`text-3xl font-bold mb-6 transition-transform duration-500 ${
                    animated ? 'scale-110 text-green-600' : ''
                }`}
            >
                🎉 Merci pour votre commande
            </h1>

            <div className="bg-white p-6 rounded shadow space-y-4 text-left">
                <p><strong>Statut :</strong> {payment.status}</p>
                <p><strong>Montant :</strong> {payment.amount} {payment.currency}</p>
                <p><strong>Client :</strong> {payment.user.name} ({payment.user.email})</p>
                <p><strong>Commande :</strong> #{payment.order_id || 'En cours de traitement...'}</p>

                {payment.invoice_url && (
                    <p>
                        <a
                            href={payment.invoice_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 underline"
                        >
                            📄 Télécharger la facture
                        </a>
                    </p>
                )}
            </div>

            <div className="text-center mt-10">
                <Link href="/" className="text-sm text-gray-500 hover:underline">← Retour à l’accueil</Link>
            </div>
        </div>
    );
}
