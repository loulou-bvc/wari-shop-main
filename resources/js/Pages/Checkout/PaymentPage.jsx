import React, { useEffect, useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import axios from 'axios';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

function CheckoutForm({ clientSecret, paymentId, cartId }) {
    const stripe = useStripe();
    const elements = useElements();
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) return;

        setProcessing(true);

        const result = await stripe.confirmCardPayment(clientSecret, {
            payment_method: {
                card: elements.getElement(CardElement),
                billing_details: {
                    name: 'Jean Testeur',
                },
            },
        });

        if (result.error) {
            alert('❌ Erreur : ' + result.error.message);
            setProcessing(false);
        } else if (result.paymentIntent.status === 'succeeded') {
            try {
                await axios.post('/api/payment/confirm', {
                    payment_intent_id: result.paymentIntent.id,
                    cart_id: cartId, // 🔥 important pour lier le panier
                });

                window.location.href = `/confirmation/${paymentId}`;
            } catch (err) {
                alert('Erreur lors de la confirmation côté serveur');
                setProcessing(false);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">Carte bancaire</label>
            <div className="p-4 border border-gray-300 rounded-md bg-white shadow-sm">
                <CardElement
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#333',
                                '::placeholder': { color: '#aaa' },
                            },
                            invalid: { color: '#e53e3e' },
                        },
                    }}
                />
            </div>
            <button
                type="submit"
                disabled={!stripe || processing}
                className={`w-full mt-6 text-center bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition duration-200 ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
                {processing ? 'Traitement...' : '💳 Payer maintenant'}
            </button>
        </form>
    );
}

export default function PaymentPage({ cartId = 1 }) {
    const [clientSecret, setClientSecret] = useState(null);
    const [paymentId, setPaymentId] = useState(null);
    const [cartTotal, setCartTotal] = useState(0);
    const [shippingCost, setShippingCost] = useState(0);

    useEffect(() => {
        axios.post('/api/payment/cart', {
            cart_id: cartId,
            payment_method: 'card',
            currency: 'EUR',
        }).then(res => {
            setClientSecret(res.data.client_secret);
            setPaymentId(res.data.payment_id);
            setCartTotal(res.data.cart_total);
            setShippingCost(res.data.shipping_cost);
        });
    }, [cartId]);

    const totalAmount = (cartTotal + shippingCost).toFixed(2);

    if (!clientSecret || !paymentId) {
        return <div className="p-8 text-center text-gray-500 text-lg">⏳ Création du paiement en cours...</div>;
    }

    return (
        <div className="max-w-6xl mx-auto py-16 px-4 grid md:grid-cols-3 gap-10">
            {/* Paiement par carte */}
            <div className="md:col-span-2 bg-white p-8 rounded shadow-md border border-gray-100">
                <h1 className="text-3xl font-bold mb-6">Paiement sécurisé</h1>
                <Elements stripe={stripePromise}>
                    <CheckoutForm clientSecret={clientSecret} paymentId={paymentId} cartId={cartId} />
                </Elements>
            </div>

            {/* Récapitulatif */}
            <div className="bg-white p-6 rounded shadow-md border border-gray-100 h-fit">
                <h2 className="text-xl font-bold mb-4">🧾 Récapitulatif</h2>
                <ul className="space-y-3 text-gray-700 text-sm">
                    <li className="flex justify-between">
                        <span>Articles</span>
                        <span>{cartTotal.toFixed(2)} €</span>
                    </li>
                    <li className="flex justify-between">
                        <span>Livraison</span>
                        <span>{shippingCost.toFixed(2)} €</span>
                    </li>
                    <hr className="my-2 border-gray-300" />
                    <li className="flex justify-between font-bold text-base">
                        <span>Total</span>
                        <span>{totalAmount} €</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
