import { useState, useEffect, useContext } from "react";
import { AuthContext } from '@/Contexts/AuthContext';
import axios from "@/lib/axios.js";
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';
import { router, Head } from '@inertiajs/react';

import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';

export default function Login() {
    const { t } = useTranslation();
    const { user, setUser } = useContext(AuthContext);

    const [data, setData] = useState({
        email: '',
        password: '',
        remember: false,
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
            const response = await axios.post('/api/login', {
                email: data.email,
                password: data.password,
            });

            const token = response.data.token;
            localStorage.setItem('auth_token', token);
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

            // Récupération des infos utilisateur
            const me = await axios.get('/api/me');
            setUser(me.data);

            toast.success(t("Connexion réussie, redirection..."));

            const redirectTo = localStorage.getItem('redirect_after_login');
            if (redirectTo) {
                localStorage.removeItem('redirect_after_login');
                window.location.href = redirectTo;
            } else {
                window.location.href = '/';
            }


        } catch (error) {
            console.log('Erreur login :', error);
            console.error("Erreur Axios :", error); // 🔥 ici
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
                toast.error("Erreur de validation");
            } else {
                toast.error("Identifiants incorrects ou serveur indisponible");
            }
        } finally {
            setProcessing(false);
        }
    };

    useEffect(() => {
        const redirectTo = new URLSearchParams(window.location.search).get('redirect');
        if (redirectTo) {
            localStorage.setItem('redirect_after_login', redirectTo);
        }
    }, []);

    return (
        <GuestLayout>
            <Head title={t("Connexion")} />

            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="email" value={t("Email")} />
                    <TextInput
                        id="email"
                        type="email"
                        value={data.email}
                        autoComplete="username"
                        isFocused
                        onChange={(e) => handleChange('email', e.target.value)}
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
                        autoComplete="current-password"
                        onChange={(e) => handleChange('password', e.target.value)}
                        className="mt-1 block w-full"
                    />
                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) => handleChange('remember', e.target.checked)}
                        />
                        <span className="ms-2 text-sm text-gray-600">
                            {t("Se souvenir de moi")}
                        </span>
                    </label>
                </div>

                <div className="mt-4 flex items-center justify-end gap-4">
                    <a href="/forgot-password" className="text-sm text-gray-600 underline hover:text-gray-900">
                        {t("Mot de passe oublié ?")}
                    </a>
                    <a href="/register" className="text-sm text-gray-600 underline hover:text-gray-900">
                        {t("Créer un compte")}
                    </a>
                    <PrimaryButton type="submit" disabled={processing}>
                        {t("Connexion")}
                    </PrimaryButton>
                </div>
            </form>
        </GuestLayout>
    );
}
