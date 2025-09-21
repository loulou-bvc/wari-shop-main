import React from 'react';
import { useTranslation } from 'react-i18next';

export default function AddressCard({ address, onDelete, onSetDefault }) {
    const { t } = useTranslation();

    return (
        <div className="relative border rounded-xl p-5 shadow-sm bg-white">
            {!!address.is_default && (
                <span className="absolute top-3 right-3 text-xs bg-green-100 text-green-700 font-semibold px-2 py-1 rounded">
                    {t('Adresse principale')}
                </span>
            )}

            <div className="space-y-1 text-sm text-gray-700">
                {!!address.label && address.label !== '0' && (
                    <p className="font-bold text-blue-600">{address.label}</p>
                )}
                <p className="font-bold">{address.first_name} {address.last_name}</p>
                <p>{address.line1}</p>
                {address.line2 && <p>{address.line2}</p>}
                <p>{address.zip_code} {address.city}</p>
                <p>{address.country}</p>
                <p>{address.phone}</p>
                {address.company && <p>{address.company}</p>}
                {address.delivery_instructions && <p className="italic">{address.delivery_instructions}</p>}
            </div>

            <div className="flex gap-2 mt-4">
                {!address.is_default && (
                    <button onClick={onSetDefault} className="text-xs bg-blue-300 text-white px-6 py-3 rounded hover:bg-blue-500">
                        {t('Définir par défaut')}
                    </button>
                )}
                <button onClick={onDelete} className="text-xs bg-red-300 text-white px-4 py-2 rounded hover:bg-red-500">
                    {t('Supprimer')}
                </button>
            </div>
        </div>
    );
}
