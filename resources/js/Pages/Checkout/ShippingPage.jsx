import React, { useEffect, useRef, useState } from 'react';
import { Head, Link, router, useForm } from '@inertiajs/react';
import AppLayout from '@/Layouts/AppLayout';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';
import api from '@/lib/axios';

export default function ShippingPage() {
    const { t } = useTranslation();
    const shippingAddressRef = useRef(null);
    const billingAddressRef = useRef(null);

    const [cartId, setCartId] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [selectedAddressId, setSelectedAddressId] = useState(null);
    const [addingNewAddress, setAddingNewAddress] = useState(true);

    const { data, setData, processing } = useForm({
        shipping: {
            label: '',
            civility: 'Mme',
            first_name: '',
            last_name: '',
            zip_code: '',
            city: '',
            line1: '',
            line2: '',
            country: 'France',
            phone: '',
            company: '',
            delivery_instructions: '',
        },
        save: false,
        is_default: false,
    });

    // 🔄 Récupération du panier
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('cart');
        setCartId(id);
    }, []);

    // 🔄 Récupération des adresses
    useEffect(() => {
        const fetchAddresses = async () => {
            try {
                const res = await api.get('/api/addresses');
                setAddresses(res.data);
                const defaultAddress = res.data.find(a => a.is_default);
                if (defaultAddress) {
                    setSelectedAddressId(defaultAddress.id);
                    setAddingNewAddress(false);
                }
            } catch (err) {
                console.error(err);
                toast.error(t("Impossible de récupérer vos adresses."));
            }
        };

        fetchAddresses();
    }, []);

    // 🔁 Autocomplete Google Maps
    const setupAutocomplete = (ref, type) => {
        if (!window.google || !ref.current) return;
        const autocomplete = new window.google.maps.places.Autocomplete(ref.current, {
            types: ['address'],
            componentRestrictions: { country: 'fr' },
        });

        autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace();
            const zip = place.address_components?.find(c => c.types.includes('postal_code'))?.long_name || '';
            const city = place.address_components?.find(c => c.types.includes('locality'))?.long_name || '';
            const line1 = place.formatted_address || '';
            setData(`shipping.zip_code`, zip);
            setData(`shipping.city`, city);
            setData(`shipping.line1`, line1);
        });
    };

    useEffect(() => {
        const interval = setInterval(() => {
            if (window.google?.maps?.places) {
                setupAutocomplete(shippingAddressRef, 'shipping');
                setupAutocomplete(billingAddressRef, 'billing');
                clearInterval(interval);
            }
        }, 300);
        return () => clearInterval(interval);
    }, []);

    // ✅ Envoi du formulaire
    const submit = async (e) => {
        e.preventDefault();
        if (!cartId) {
            toast.error(t("ID du panier introuvable."));
            return;
        }

        try {
            let addressId = null;

            if (addingNewAddress) {
                if (data.save) {
                    const res = await api.post('/api/addresses', {
                        ...data.shipping,
                        type: 'shipping',
                        is_default: data.is_default,
                    });
                    addressId = res.data.address.id;
                } else {
                    const res = await api.post('/api/addresses/temp', {
                        ...data.shipping,
                        type: 'shipping',
                    });
                    addressId = res.data.id;
                }
            } else {
                addressId = selectedAddressId;
            }

            await api.post('/api/carts/set-shipping-address', {
                cart_id: cartId,
                address_id: addressId,
            });

            router.visit(`/checkout/payment?cart=${cartId}`);
        } catch (err) {
            console.error(err.response?.data || err);
            toast.error(t("Erreur lors de la validation de l'adresse."));
        }
    };

    return (
        <AppLayout>
            <Head title={t('Livraison')} />
            <form onSubmit={submit} className="max-w-5xl mx-auto py-12 px-4 space-y-10">
                <div className="flex items-center justify-center gap-4 text-sm text-gray-500 mb-10">
                    <Link href="/cart" className="text-black font-semibold">✅ {t('Panier')}</Link>
                    <span>→</span>
                    <span className="text-black font-bold">{t('Livraison')}</span>
                    <span>→</span>
                    <span>{t('Paiement')}</span>
                </div>

                <h1 className="text-3xl font-bold">{t('Choisissez votre adresse')}</h1>

                {/* Adresses existantes */}
                {addresses.length > 0 && (
                    <div className="grid md:grid-cols-2 gap-6 mt-8">
                        {addresses.map(address => (
                            <div
                                key={address.id}
                                onClick={() => {
                                    setSelectedAddressId(address.id);
                                    setAddingNewAddress(false);
                                }}
                                className={`relative p-4 rounded-lg border-2 cursor-pointer transition-all ${
                                    selectedAddressId === address.id && !addingNewAddress
                                        ? 'border-black shadow'
                                        : 'border-gray-300'
                                }`}
                            >
                                {!!address.is_default && (
                                    <span className="absolute top-2 right-2 text-xs bg-green-100 text-green-700 font-semibold px-2 py-1 rounded">
                                        {t('Par défaut')}
                                    </span>
                                )}
                                <div className="space-y-1 text-sm text-gray-800">
                                    {address.label && <p className="text-blue-600 font-bold">{address.label}</p>}
                                    <p>{address.first_name} {address.last_name}</p>
                                    <p>{address.line1}</p>
                                    {address.line2 && <p>{address.line2}</p>}
                                    <p>{address.zip_code} {address.city}</p>
                                    <p>{address.country}</p>
                                    <p>{address.phone}</p>
                                </div>
                            </div>
                        ))}

                        {/* Bouton pour ajouter une adresse */}
                        <div
                            onClick={() => {
                                setSelectedAddressId(null);
                                setAddingNewAddress(true);
                            }}
                            className={`p-4 rounded-lg border-2 cursor-pointer text-center ${
                                addingNewAddress ? 'border-black shadow' : 'border-gray-300'
                            }`}
                        >
                            <div className="text-gray-700">➕ {t('Ajouter une nouvelle adresse')}</div>
                        </div>
                    </div>
                )}

                {/* Formulaire nouvelle adresse */}
                {addingNewAddress && (
                    <div className="mt-10 space-y-6 bg-white p-6 rounded shadow">
                        <h2 className="text-xl font-semibold">{t('Nouvelle adresse')}</h2>
                        <div className="grid md:grid-cols-2 gap-4">
                            <input className="input" placeholder={t('Nom de l\'adresse')} value={data.shipping.label} onChange={e => setData('shipping.label', e.target.value)} />
                            <input className="input" placeholder={t('Civilité')} value={data.shipping.civility} onChange={e => setData('shipping.civility', e.target.value)} />
                            <input className="input" placeholder={t('Prénom')} value={data.shipping.first_name} onChange={e => setData('shipping.first_name', e.target.value)} />
                            <input className="input" placeholder={t('Nom')} value={data.shipping.last_name} onChange={e => setData('shipping.last_name', e.target.value)} />
                            <input className="input" placeholder={t('Code postal')} value={data.shipping.zip_code} onChange={e => setData('shipping.zip_code', e.target.value)} />
                            <input className="input" placeholder={t('Ville')} value={data.shipping.city} onChange={e => setData('shipping.city', e.target.value)} />
                            <input className="input md:col-span-2" ref={shippingAddressRef} placeholder={t('Adresse')} value={data.shipping.line1} onChange={e => setData('shipping.line1', e.target.value)} />
                            <input className="input md:col-span-2" placeholder={t("Complément d'adresse")} value={data.shipping.line2} onChange={e => setData('shipping.line2', e.target.value)} />
                            <input className="input md:col-span-2" placeholder={t("Téléphone")} value={data.shipping.phone} onChange={e => setData('shipping.phone', e.target.value)} />
                            <input className="input md:col-span-2" placeholder={t("Société (facultatif)")} value={data.shipping.company} onChange={e => setData('shipping.company', e.target.value)} />
                            <input className="input md:col-span-2" placeholder={t("Instructions de livraison (facultatif)")} value={data.shipping.delivery_instructions} onChange={e => setData('shipping.delivery_instructions', e.target.value)} />
                        </div>

                        <label className="flex items-center gap-2 mt-4">
                            <input type="checkbox" checked={data.save} onChange={e => setData('save', e.target.checked)} />
                            <span>{t("Enregistrer cette adresse dans mon compte")}</span>
                        </label>

                        {data.save && (
                            <label className="flex items-center gap-2 mt-2 ml-4">
                                <input type="checkbox" checked={data.is_default} onChange={e => setData('is_default', e.target.checked)} />
                                <span>{t("Définir comme adresse principale")}</span>
                            </label>
                        )}
                    </div>
                )}

                <div className="text-right mt-8">
                    <button type="submit" disabled={processing} className="bg-black text-white px-8 py-3 rounded hover:bg-gray-800">
                        {processing ? t('Chargement...') : t('Continuer vers le paiement')}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}
