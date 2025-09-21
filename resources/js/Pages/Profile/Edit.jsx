import React, { useContext, useEffect, useState } from 'react';
import AppLayout from '@/Layouts/AppLayout';
import { Head, useForm, router } from '@inertiajs/react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { toast } from 'react-toastify';
import { AuthContext } from '@/Contexts/AuthContext';
import 'react-toastify/dist/ReactToastify.css';

export default function Edit() {
    const { user } = useContext(AuthContext);

    // initialiser quoi qu'il arrive (avec valeurs vides au pire)
    const { data, setData, patch, processing, errors, reset } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        phone: user?.phone || '',
        birthday: user?.birthday || '',
        password: '',
        password_confirmation: ''
    });

    const [modalOpen, setModalOpen] = useState(false);

    // rediriger si non connecté (mais après avoir appelé TOUS les hooks)
    useEffect(() => {
        if (user === null) {
            window.location.href = '/login?redirect=/profile';
        }
    }, [user]);

    const handleSubmit = (e) => {
        e.preventDefault();

        patch('/api/profile', {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Profil mis à jour ✅');
                setModalOpen(true);
            },
            onError: () => {
                toast.error('Erreur lors de la mise à jour');
            }
        });
    };

    const logout = (e) => {
        e.preventDefault();
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
    };

    useEffect(() => {
        if (modalOpen) {
            const timeout = setTimeout(() => setModalOpen(false), 3000);
            return () => clearTimeout(timeout);
        }
    }, [modalOpen]);

    if (user === null) {
        return <div className="text-center mt-20">Chargement du profil...</div>;
    }

    return (
        <AppLayout>
            <Head title="Mon compte" />

            <div className="max-w-xl mx-auto py-10">
                <h2 className="text-2xl font-bold mb-6">Mes informations</h2>

                {modalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                        <div className="bg-white rounded shadow-lg p-6 max-w-md w-full">
                            <h2 className="text-xl font-bold text-green-600 mb-2">✅ Profil mis à jour</h2>
                            <p className="text-gray-700">Vos informations ont bien été enregistrées.</p>
                            <button
                                onClick={() => setModalOpen(false)}
                                className="mt-4 px-4 py-2 bg-black text-white rounded hover:bg-gray-800 transition"
                            >
                                Fermer
                            </button>
                        </div>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block mb-1 font-semibold">Nom</label>
                        <input
                            id="name"
                            type="text"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            className="w-full border px-4 py-2 rounded"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                    </div>

                    <div>
                        <label htmlFor="email" className="block mb-1 font-semibold">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full border px-4 py-2 rounded"
                        />
                        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Téléphone</label>
                        <PhoneInput
                            country={'fr'}
                            value={data.phone}
                            onChange={(phone) => setData('phone', phone)}
                            inputStyle={{
                                width: '100%',
                                height: '40px',
                                borderRadius: '0.375rem',
                                border: '1px solid #d1d5db',
                                paddingLeft: '48px',
                                backgroundColor: 'white',
                            }}
                        />
                        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                    </div>

                    <div>
                        <label htmlFor="birthday" className="block text-sm font-medium text-gray-700">Date de naissance</label>
                        <input
                            id="birthday"
                            name="birthday"
                            type="date"
                            value={data.birthday}
                            onChange={(e) => setData('birthday', e.target.value)}
                            className="mt-1 block w-full border rounded-md shadow-sm p-2"
                        />
                        {errors.birthday && <p className="text-red-500 text-sm mt-1">{errors.birthday}</p>}
                    </div>

                    <div>
                        <label htmlFor="password" className="block mb-1 font-semibold">Nouveau mot de passe</label>
                        <input
                            id="password"
                            type="password"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className="w-full border px-4 py-2 rounded"
                        />
                        {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
                    </div>

                    <div>
                        <label htmlFor="password_confirmation" className="block mb-1 font-semibold">Confirmer le mot de passe</label>
                        <input
                            id="password_confirmation"
                            type="password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            className="w-full border px-4 py-2 rounded"
                        />
                        {errors.password_confirmation && <p className="text-red-500 text-sm mt-1">{errors.password_confirmation}</p>}
                    </div>

                    <div className="pt-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
                        >
                            Enregistrer
                        </button>
                    </div>
                </form>

                <form onSubmit={logout}>
                    <div className="pt-4">
                        <button
                            type="submit"
                            className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700 transition"
                        >
                            Déconnexion
                        </button>
                    </div>
                </form>
            </div>
        </AppLayout>
    );
}
