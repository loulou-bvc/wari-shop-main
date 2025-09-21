import { useState } from 'react';
import axios from '@/lib/axios.js'; // ton instance axios avec CSRF / Bearer
import { useTranslation } from 'react-i18next';
import { Head } from '@inertiajs/react';
import { toast } from 'react-hot-toast';

import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import PhoneInput from 'react-phone-input-2';

export default function Register() {
    const { t } = useTranslation();

    const [data, setData] = useState({
        name: '',
        email: '',
        birthday: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);

    const handleChange = (key, value) => {
        setData({ ...data, [key]: value });
    };

    const submit = async (e) => {
        e.preventDefault();
        setProcessing(true);
        setErrors({});

        try {
            const response = await axios.post('/api/register', data);

            const token = response.data.token;
            if (token) {
                localStorage.setItem('auth_token', token);
                axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
            }

            toast.success(t("Compte créé avec succès"));
            window.location.href = '/home'; // ou autre redirection

        } catch (error) {
            console.error("Erreur lors de l'inscription :", error); // ← log complet ici

            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
                toast.error(t("Erreur de validation"));
            } else {
                toast.error(t("Erreur lors de la création du compte"));
            }
        } finally {
            setProcessing(false);
        }
    };


    return (
        <GuestLayout>
            <Head title={t("Créer un compte")} />

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="name" value={t("Nom complet")} />
                    <TextInput
                        id="name"
                        value={data.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        required
                        autoComplete="name"
                        className="mt-1 block w-full"
                    />
                    <InputError message={errors.name} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="phone" value={t("Téléphone")} />
                    <PhoneInput
                        country={'fr'}
                        value={data.phone}
                        onChange={(phone) => handleChange('phone', phone)}
                        inputStyle={{
                            width: '100%',
                            height: '40px',
                            borderRadius: '0.375rem',
                            border: '1px solid #d1d5db',
                            paddingLeft: '48px',
                        }}
                    />
                    <InputError message={errors.phone} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="birthday" value={t("Date de naissance")} />
                    <input
                        id="birthday"
                        type="date"
                        value={data.birthday}
                        onChange={(e) => handleChange('birthday', e.target.value)}
                        className="mt-1 block w-full border rounded-md shadow-sm p-2"
                    />
                    <InputError message={errors.birthday} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="email" value={t("Email")} />
                    <TextInput
                        id="email"
                        type="email"
                        value={data.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        required
                        autoComplete="username"
                        className="mt-1 block w-full"
                    />
                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value={t("Mot de passe")} />
                    <TextInput
                        id="password"
                        type="password"
                        value={data.password}
                        onChange={(e) => handleChange('password', e.target.value)}
                        required
                        autoComplete="new-password"
                        className="mt-1 block w-full"
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password_confirmation" value={t("Confirmer le mot de passe")} />
                    <TextInput
                        id="password_confirmation"
                        type="password"
                        value={data.password_confirmation}
                        onChange={(e) => handleChange('password_confirmation', e.target.value)}
                        required
                        autoComplete="new-password"
                        className="mt-1 block w-full"
                    />
                    <InputError message={errors.password_confirmation} className="mt-2" />
                </div>

                <div className="mt-4 flex items-center justify-end">
                    <a
                        href="/login"
                        className="rounded-md text-sm text-gray-600 underline hover:text-gray-900"
                    >
                        {t("Déjà inscrit ?")}
                    </a>

                    <PrimaryButton className="ms-4" disabled={processing}>
                        {t("Créer un compte")}
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
