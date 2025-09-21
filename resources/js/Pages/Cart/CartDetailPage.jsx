import { useEffect, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import axios from 'axios';
import { Head } from '@inertiajs/react';

export default function CartShowPage({ cartId }) {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        axios.get(`/api/carts/${cartId}`)
            .then(res => setCart(res.data.cart))
            .catch(() => console.error("Erreur chargement panier"))
            .finally(() => setLoading(false));
    }, [cartId]);

    if (loading) return <AppLayout><p>Chargement...</p></AppLayout>;
    if (!cart) return <AppLayout><p>Panier introuvable.</p></AppLayout>;

    return (
        <AppLayout>
            <Head title={`Panier - ${cart.name}`} />
            <div className="max-w-2xl mx-auto mt-10">
                <h2 className="text-xl font-bold mb-4">Contenu du panier : {cart.name}</h2>
                <ul className="space-y-2">
                    {cart.items.map(item => (
                        <li key={item.id} className="flex justify-between border p-2 rounded">
                            <span>{item.product.name}</span>
                            <span>{item.quantity}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </AppLayout>
    );
}
