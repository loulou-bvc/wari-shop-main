import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

export default function AddressForm({ form, setForm, onSubmit, processing }) {
    const { t } = useTranslation();
    const addressInputRef = useRef(null);

    const setData = (key, value) => {
        setForm(prev => ({ ...prev, [key]: value }));
    };

    useEffect(() => {
        if (!window.google || !window.google.maps) return;

        const autocomplete = new window.google.maps.places.Autocomplete(addressInputRef.current, {
            types: ['address'],
            componentRestrictions: { country: 'fr' },
        });

        autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace();
            const zip = place.address_components?.find(c => c.types.includes('postal_code'))?.long_name;
            const city = place.address_components?.find(c => c.types.includes('locality'))?.long_name;

            setData('zip_code', zip || '');
            setData('city', city || '');
            setData('line1', place.formatted_address || '');
        });
    }, []);

    return (
        <form onSubmit={onSubmit} className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
                <input type="text" className="input" placeholder={t('Nom de l\'adresse')} value={form.label} onChange={e => setData('label', e.target.value)} />
                <input className="input" placeholder={t('Prénom')} value={form.first_name} onChange={e => setData('first_name', e.target.value)} />
                <input className="input" placeholder={t('Nom')} value={form.last_name} onChange={e => setData('last_name', e.target.value)} />
                <input className="input" placeholder={t('Code postal')} value={form.zip_code} onChange={e => setData('zip_code', e.target.value)} />
                <input className="input" placeholder={t('Ville')} value={form.city} onChange={e => setData('city', e.target.value)} />
                <input className="input md:col-span-2" ref={addressInputRef} placeholder={t('Adresse')} value={form.line1} onChange={e => setData('line1', e.target.value)} />
                <input className="input md:col-span-2" placeholder={t("Complément d'adresse")} value={form.line2} onChange={e => setData('line2', e.target.value)} />
                <input className="input" placeholder={t('Téléphone')} value={form.phone} onChange={e => setData('phone', e.target.value)} />
                <input className="input" placeholder={t('Société')} value={form.company} onChange={e => setData('company', e.target.value)} />
                <textarea className="input md:col-span-2" placeholder={t('Instructions pour le livreur')} value={form.delivery_instructions} onChange={e => setData('delivery_instructions', e.target.value)} />
            </div>

            <label className="flex items-center gap-2 mt-2">
                <input type="checkbox" checked={form.is_default} onChange={e => setData('is_default', e.target.checked)} />
                <span className="text-sm">{t('Définir comme adresse principale')}</span>
            </label>

            <div className="text-right mt-4">
                <button type="submit" disabled={processing} className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800">
                    {t('Ajouter')}
                </button>
            </div>
        </form>
    );
}
