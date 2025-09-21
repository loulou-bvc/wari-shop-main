// pages/Account/AddressesPage.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import AppLayout from '@/Layouts/AppLayout';
import { useTranslation } from 'react-i18next';
import AddressCard from '@/Components/AddressCard';
import AddressForm from '@/Components/AddressForm';

export default function AddressesPage() {
    const { t } = useTranslation();
    const [addresses, setAddresses] = useState([]);
    const [loading, setLoading] = useState(true);

    const [form, setForm] = useState({
        type: 'shipping',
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
        is_default: false,
    });

    const [processing, setProcessing] = useState(false);

    const fetchAddresses = async () => {
        try {
            const res = await axios.get('/api/addresses');
            setAddresses(res.data);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAddresses();
    }, []);

    const submit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        try {
            await axios.post('/api/addresses', form);
            await fetchAddresses();
            setForm(prev => ({ ...prev, label: '', first_name: '', last_name: '', zip_code: '', city: '', line1: '', line2: '', phone: '', company: '', delivery_instructions: '', is_default: false }));
        } catch (e) {
            console.error(e);
        } finally {
            setProcessing(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm(t('Voulez-vous vraiment supprimer cette adresse ?'))) return;
        await axios.delete(`/api/addresses/${id}`);
        setAddresses(addresses.filter(a => a.id !== id));
    };

    const handleSetDefault = async (id) => {
        await axios.post(`/api/addresses/${id}/default`);
        await fetchAddresses();
    };

    return (
        <AppLayout>
            <div className="max-w-6xl mx-auto py-12 px-4">
                <h1 className="text-3xl font-bold mb-8">{t('Mes adresses')}</h1>

                {loading ? <p>Chargement...</p> : (
                    <>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {addresses.map(address => (
                                <AddressCard
                                    key={address.id}
                                    address={address}
                                    onDelete={() => handleDelete(address.id)}
                                    onSetDefault={() => handleSetDefault(address.id)}
                                />
                            ))}
                        </div>

                        {addresses.length < 3 && (
                            <div className="mt-12 bg-white p-6 rounded shadow">
                                <h2 className="text-xl font-bold mb-6">{t('Ajouter une adresse')}</h2>
                                <AddressForm
                                    form={form}
                                    setForm={setForm}
                                    onSubmit={submit}
                                    processing={processing}
                                />
                            </div>
                        )}
                    </>
                )}
            </div>
        </AppLayout>
    );
}
